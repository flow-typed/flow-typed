// @flow
import { describe, it } from "flow-typed-test";
import {
  AclOperationTypes,
  AssignerProtocol,
  CompressionCodecs,
  CompressionTypes,
  ConfigResourceTypes,
  Kafka,
  KafkaJSAggregateError,
  KafkaJSConnectionError,
  KafkaJSError,
  KafkaJSNonRetriableError,
  KafkaJSNumberOfRetriesExceeded,
  KafkaJSOffsetOutOfRange,
  KafkaJSProtocolError,
  KafkaJSRequestTimeoutError,
  PartitionAssigners,
  Partitioners,
  isKafkaJSError,
  logLevel,
} from "kafkajs";
import type {
  CompressionType,
  Consumer,
  ConsumerConfig,
  ConsumerCrashEvent,
  ConsumerRunConfig,
  ConsumerSubscribeTopic,
  ConsumerSubscribeTopics,
  EachBatchPayload,
  EachMessagePayload,
  ICustomPartitioner,
  KafkaConfig,
  KafkaMessage,
  LogLevel,
  Mechanism,
  Message,
  Producer,
  ProducerConfig,
  ProducerRecord,
  RecordMetadata,
  SASLOptions,
  Transaction,
} from "kafkajs";

// Flow 0.280.0 changed the error code for missing and unknown properties. It is
// the same in every version when the expected type is a union.
type Maybe<T> = T | null;

const brokers = ["kafka1:9092", "kafka2:9092"];

describe("Kafka", () => {
  it("accepts the client options", () => {
    new Kafka({ brokers });
    new Kafka({ brokers: async () => ["kafka1:9092"] });
    new Kafka({
      brokers,
      clientId: "my-app",
      connectionTimeout: 1000,
      authenticationTimeout: 1000,
      reauthenticationThreshold: 1000,
      requestTimeout: 30000,
      enforceRequestTimeout: true,
      logLevel: logLevel.ERROR,
      logCreator: level => entry => {
        const message: string = entry.log.message;
        console.log(level, entry.namespace, message);
      },
      retry: { initialRetryTime: 100, maxRetryTime: 30000, retries: 8 },
      ssl: {
        ca: ["ca"],
        cert: "cert",
        key: "key",
        rejectUnauthorized: false,
        minVersion: "TLSv1.2",
      },
      sasl: { mechanism: "plain", username: "user", password: "secret" },
    });
  });

  it("accepts every SASL mechanism", () => {
    const scram: SASLOptions = {
      mechanism: "scram-sha-512",
      username: "user",
      password: "secret",
    };
    const aws: SASLOptions = {
      mechanism: "aws",
      authorizationIdentity: "AIDAIOSFODNN7EXAMPLE",
      accessKeyId: "id",
      secretAccessKey: "secret",
    };
    const oauth: SASLOptions = {
      mechanism: "oauthbearer",
      oauthBearerProvider: async () => ({ value: "token" }),
    };
    new Kafka({ brokers, ssl: true, sasl: scram });
    new Kafka({ brokers, ssl: true, sasl: aws });
    new Kafka({ brokers, ssl: true, sasl: oauth });
  });

  it("accepts a custom SASL mechanism and socket factory", () => {
    const mechanism: Mechanism = {
      mechanism: "AWS_MSK_IAM",
      authenticationProvider: ({ host, port, logger, saslAuthenticate }) => ({
        authenticate: async () => {
          logger.debug(`${host}:${port}`);
        },
      }),
    };
    new Kafka({
      brokers,
      sasl: mechanism,
      socketFactory: ({ host, port, ssl, onConnect }) => ({ host, port }),
    });
    // $FlowExpectedError[incompatible-type] - authenticationProvider is a function
    const badMechanism: Mechanism = { mechanism: "custom", authenticationProvider: "x" };
  });

  it("accepts a log creator that returns something", () => {
    const log = (message: string): boolean => true;
    new Kafka({ brokers, logCreator: level => entry => log(entry.label) });
  });

  it("rejects invalid client options", () => {
    // $FlowExpectedError[incompatible-type] - brokers is required
    const noBrokers: Maybe<KafkaConfig> = { clientId: "my-app" };
    // $FlowExpectedError[incompatible-type] - brokers is a list
    const oneBroker: KafkaConfig = { brokers: "kafka1:9092" };
    // $FlowExpectedError[incompatible-type] - clientId is a string
    const badClientId: KafkaConfig = { brokers, clientId: 1 };
    // $FlowExpectedError[incompatible-type] - 3 is not a log level
    const badLogLevel: KafkaConfig = { brokers, logLevel: 3 };
    // $FlowExpectedError[incompatible-type] - retries is a number
    const badRetry: KafkaConfig = { brokers, retry: { retries: "8" } };
    // $FlowExpectedError[incompatible-type] - unknown option
    const unknownOption: Maybe<KafkaConfig> = { brokers, unknown: true };
    // $FlowExpectedError[incompatible-type] - password is missing
    const noPassword: SASLOptions = { mechanism: "plain", username: "user" };
  });

  it("only has the documented methods", () => {
    const kafka = new Kafka({ brokers });
    kafka.logger().info("message", { extra: 1 });
    const admin = kafka.admin({ retry: { retries: 2 } });
    admin.createTopics({ topics: [] });
    // $FlowExpectedError[prop-missing]
    kafka.connect();
  });
});

describe("Producer", () => {
  const kafka = new Kafka({ brokers });

  it("accepts the producer options", () => {
    const producer: Producer = kafka.producer();
    kafka.producer({
      createPartitioner: Partitioners.LegacyPartitioner,
      retry: { retries: 2 },
      metadataMaxAge: 300000,
      allowAutoTopicCreation: false,
      idempotent: true,
      transactionalId: "id",
      transactionTimeout: 60000,
      maxInFlightRequests: 1,
    });
  });

  it("rejects invalid producer options", () => {
    // $FlowExpectedError[incompatible-type] - idempotent is a boolean
    const badIdempotent: ProducerConfig = { idempotent: "yes" };
    // $FlowExpectedError[incompatible-type] - unknown option
    const unknownOption: Maybe<ProducerConfig> = { maxQueueSize: 1 };
  });

  it("sends messages", async () => {
    const producer = kafka.producer();
    await producer.connect();

    const messages: Array<Message> = [
      { value: "value" },
      { key: "key", value: "value", partition: 0, timestamp: "1672531200000" },
      { key: null, value: null },
      {
        value: "value",
        headers: { id: "1", list: ["a", "b"] },
      },
    ];
    const metadata: Array<RecordMetadata> = await producer.send({
      topic: "test-topic",
      messages,
      acks: -1,
      timeout: 30000,
      compression: CompressionTypes.GZIP,
    });
    const offset: string | void = metadata[0].baseOffset;
    // $FlowExpectedError[incompatible-type] - offsets are strings
    const numericOffset: number | void = metadata[0].baseOffset;

    await producer.sendBatch({ topicMessages: [{ topic: "test-topic", messages }] });
    await producer.disconnect();

    // $FlowExpectedError[prop-missing]
    producer.subscribe({ topics: ["test-topic"] });
  });

  it("rejects invalid messages", () => {
    // $FlowExpectedError[incompatible-type] - value is required
    const noValue: Maybe<Message> = { key: "key" };
    // $FlowExpectedError[incompatible-type] - timestamp is a string
    const numericTimestamp: Message = { value: "value", timestamp: 1672531200000 };
    // $FlowExpectedError[incompatible-type] - topic is required
    const noTopic: Maybe<ProducerRecord> = { messages: [] };
    // $FlowExpectedError[incompatible-type] - 9 is not a compression type
    const badCompression: ProducerRecord = { topic: "a", messages: [], compression: 9 };
  });

  it("uses transactions", async () => {
    const transaction: Transaction = await kafka
      .producer({ transactionalId: "id", maxInFlightRequests: 1, idempotent: true })
      .transaction();
    await transaction.send({ topic: "test-topic", messages: [{ value: "value" }] });
    await transaction.sendOffsets({
      consumerGroupId: "test-group",
      topics: [{ topic: "test-topic", partitions: [{ partition: 0, offset: "1" }] }],
    });
    await transaction.commit();
    await transaction.abort();
    // $FlowExpectedError[prop-missing]
    transaction.rollback();
  });

  it("listens to events", () => {
    const producer = kafka.producer();
    const removeListener = producer.on(producer.events.CONNECT, event => {
      const timestamp: number = event.timestamp;
    });
    removeListener();
    // $FlowExpectedError[prop-missing]
    producer.events.CRASH;
  });

  it("uses partitioners", () => {
    const partitioners: Array<ICustomPartitioner> = [
      Partitioners.DefaultPartitioner,
      Partitioners.LegacyPartitioner,
      Partitioners.JavaCompatiblePartitioner,
      () => ({ topic, partitionMetadata, message }) =>
        message.key == null ? 0 : partitionMetadata[0].partitionId,
    ];
    // $FlowExpectedError[prop-missing] - removed in v2
    Partitioners.RoundRobinPartitioner;
    // $FlowExpectedError[incompatible-type] - a partitioner returns a number
    const badPartitioner: ICustomPartitioner = () => () => "0";
  });
});

describe("Consumer", () => {
  const kafka = new Kafka({ brokers });

  it("accepts the consumer options", () => {
    const consumer: Consumer = kafka.consumer({ groupId: "test-group" });
    kafka.consumer({
      groupId: "test-group",
      partitionAssigners: [PartitionAssigners.roundRobin],
      metadataMaxAge: 300000,
      sessionTimeout: 30000,
      rebalanceTimeout: 60000,
      heartbeatInterval: 3000,
      maxBytesPerPartition: 1048576,
      minBytes: 1,
      maxBytes: 10485760,
      maxWaitTimeInMs: 5000,
      retry: { retries: 5, restartOnFailure: async error => error.message !== "fatal" },
      allowAutoTopicCreation: true,
      maxInFlightRequests: 1,
      readUncommitted: false,
      rackId: "rack",
    });
  });

  it("rejects invalid consumer options", () => {
    // $FlowExpectedError[incompatible-type] - groupId is required
    const noGroupId: Maybe<ConsumerConfig> = { sessionTimeout: 30000 };
    // $FlowExpectedError[incompatible-type] - sessionTimeout is a number
    const badTimeout: ConsumerConfig = { groupId: "a", sessionTimeout: "30000" };
    // $FlowExpectedError[incompatible-type] - unknown option
    const unknownOption: Maybe<ConsumerConfig> = { groupId: "a", fromBeginning: true };
  });

  it("subscribes to topics", async () => {
    const consumer = kafka.consumer({ groupId: "test-group" });
    await consumer.connect();
    await consumer.subscribe({ topics: ["test-topic", /^test-/], fromBeginning: true });
    await consumer.subscribe({ topic: "test-topic" });
    await consumer.subscribe({ topic: /^test-/ });

    // $FlowExpectedError[incompatible-type] - topics is a list
    const badTopics: ConsumerSubscribeTopics = { topics: "test-topic" };
    // $FlowExpectedError[incompatible-type] - topic is a string or a RegExp
    const badTopic: ConsumerSubscribeTopic = { topic: 1 };
  });

  it("consumes each message", async () => {
    const consumer = kafka.consumer({ groupId: "test-group" });
    await consumer.run({
      autoCommitInterval: 5000,
      autoCommitThreshold: null,
      partitionsConsumedConcurrently: 3,
      eachMessage: async ({ topic, partition, message, heartbeat, pause }) => {
        const offset: string = message.offset;
        const value: string | null = message.value ? message.value.toString() : null;
        const header = message.headers ? message.headers.id : undefined;
        console.log(topic, partition, offset, value, header);
        await heartbeat();
        const resume = pause();
        resume();

        // Consumed keys and values can be produced again
        await kafka.producer().send({
          topic: "other-topic",
          messages: [{ key: message.key, value: message.value, headers: message.headers }],
        });
        await kafka.producer().send({ topic: "other-topic", messages: [message] });
        await kafka.producer().send({ topic: "other-topic", messages: [{ ...message }] });
        await kafka.producer().send({
          topic: "other-topic",
          messages: [{ ...message, value: "changed" }],
        });
      },
    });
    await consumer.stop();
    await consumer.disconnect();

    const handler = async ({ message }: EachMessagePayload) => {
      // $FlowExpectedError[incompatible-use] - value can be null
      message.value.toString();
      // $FlowExpectedError[incompatible-type] - offset is not a number
      const offset: number = message.offset;
    };
    await consumer.run({ eachMessage: handler });

    // $FlowExpectedError[incompatible-type] - autoCommit is a boolean
    const badAutoCommit: ConsumerRunConfig = { autoCommit: "yes" };
    // $FlowExpectedError[incompatible-type] - unknown option
    const unknownOption: Maybe<ConsumerRunConfig> = { onMessage: handler };
  });

  it("consumes each batch", async () => {
    const consumer = kafka.consumer({ groupId: "test-group" });
    await consumer.run({
      eachBatchAutoResolve: false,
      eachBatch: async ({
        batch,
        resolveOffset,
        heartbeat,
        commitOffsetsIfNecessary,
        uncommittedOffsets,
        isRunning,
        isStale,
      }) => {
        for (const message of batch.messages) {
          if (!isRunning() || isStale()) break;
          const consumed: KafkaMessage = message;
          resolveOffset(consumed.offset);
          await heartbeat();
        }
        await kafka.producer().sendBatch({
          topicMessages: [{ topic: "other-topic", messages: batch.messages }],
        });
        await commitOffsetsIfNecessary();
        await commitOffsetsIfNecessary(uncommittedOffsets());
      },
    });

    const handler = async ({ batch }: EachBatchPayload) => {
      const lag: string = batch.offsetLag();
      // $FlowExpectedError[incompatible-type] - there may be no first offset
      const firstOffset: string = batch.firstOffset();
      // $FlowExpectedError[prop-missing]
      batch.message;
    };
    await consumer.run({ eachBatch: handler });
  });

  it("manages offsets", async () => {
    const consumer = kafka.consumer({ groupId: "test-group" });
    await consumer.commitOffsets([
      { topic: "test-topic", partition: 0, offset: "1" },
      { topic: "test-topic", partition: 1, offset: "1", metadata: "event-id" },
    ]);
    consumer.seek({ topic: "test-topic", partition: 0, offset: "1" });
    consumer.pause([{ topic: "test-topic" }]);
    consumer.resume([{ topic: "test-topic", partitions: [0] }]);
    const topics: Array<string> = consumer.paused().map(({ topic }) => topic);
    const { state } = await consumer.describeGroup();
    if (state === "Empty") console.log(topics);
  });

  it("listens to events", () => {
    const consumer = kafka.consumer({ groupId: "test-group" });
    consumer.on(consumer.events.CRASH, async ({ payload }: ConsumerCrashEvent) => {
      const restart: boolean = payload.restart;
      // $FlowExpectedError[incompatible-type]
      const error: string = payload.error;
    });
    // $FlowExpectedError[prop-missing]
    consumer.events.UNKNOWN;
  });
});

describe("constants", () => {
  it("has the constants of the admin client", () => {
    const topic: number = ConfigResourceTypes.TOPIC;
    const read: number = AclOperationTypes.READ;
    // $FlowExpectedError[prop-missing]
    ConfigResourceTypes.GROUP;
  });

  it("encodes the protocol of custom assigners", () => {
    const metadata = AssignerProtocol.MemberMetadata.encode({ version: 1, topics: ["a"] });
    const topics: Array<string> = AssignerProtocol.MemberMetadata.decode(metadata).topics;
    AssignerProtocol.MemberAssignment.encode({ version: 1, assignment: { a: [0, 1] } });
  });

  it("has log levels", () => {
    const logLevels: Array<LogLevel> = [
      logLevel.NOTHING,
      logLevel.ERROR,
      logLevel.WARN,
      logLevel.INFO,
      logLevel.DEBUG,
    ];
    // $FlowExpectedError[prop-missing]
    logLevel.TRACE;
  });

  it("has compression types and codecs", () => {
    const types: Array<CompressionType> = [
      CompressionTypes.None,
      CompressionTypes.GZIP,
      CompressionTypes.Snappy,
      CompressionTypes.LZ4,
      CompressionTypes.ZSTD,
    ];
    CompressionCodecs[CompressionTypes.Snappy] = () => ({});
    // $FlowExpectedError[prop-missing]
    CompressionTypes.Brotli;
  });
});

describe("errors", () => {
  it("has a class hierarchy", () => {
    const error: KafkaJSError = new KafkaJSNonRetriableError("message");
    const isError: Error = error;
    const retriable: boolean = error.retriable;

    if (error instanceof KafkaJSNumberOfRetriesExceeded) {
      const retryCount: number = error.retryCount;
    }
    if (error instanceof KafkaJSConnectionError) {
      const broker: string | void = error.broker;
    }
    if (error instanceof KafkaJSProtocolError) {
      // $FlowExpectedError[incompatible-type] - code is a number
      const code: string = error.code;
    }
    if (error instanceof KafkaJSOffsetOutOfRange) {
      const partition: number = error.partition;
    }
    if (error instanceof KafkaJSRequestTimeoutError) {
      const pendingDuration: number = error.pendingDuration;
    }
    // $FlowExpectedError[prop-missing]
    error.broker;
  });

  it("exposes the cause of an error", () => {
    const error = new KafkaJSNonRetriableError("message", { cause: new Error("cause") });
    const message: string | void = error.cause ? error.cause.message : undefined;
  });

  it("exposes the errors of an aggregate error", () => {
    const error = new KafkaJSAggregateError("message", [new Error("a"), "b"]);
    const count: number = error.errors.length;
    const isKafkaError: boolean = isKafkaJSError(error);
  });
});
