declare module "kafkajs" {
  // Flow has no builtin Buffer since 0.262.0. It is the real one when your project
  // declares it, e.g. with the `node` environment definition, and any otherwise.
  // $FlowFixMe[cannot-resolve-name]
  declare type NodeBuffer = Buffer;

  declare export type LogLevel = 0 | 1 | 2 | 4 | 5;

  declare export var logLevel: {
    readonly NOTHING: 0,
    readonly ERROR: 1,
    readonly WARN: 2,
    readonly INFO: 4,
    readonly DEBUG: 5,
  };

  declare export type LoggerEntryContent = {
    readonly timestamp: string,
    readonly message: string,
    readonly [key: string]: any,
    ...
  };

  declare export type LogEntry = {
    readonly namespace: string,
    readonly level: LogLevel,
    readonly label: string,
    readonly log: LoggerEntryContent,
  };

  declare export type LogCreator = (level: LogLevel) => (entry: LogEntry) => void;

  declare export type Logger = {
    readonly info: (message: string, extra?: { readonly [key: string]: unknown, ... }) => void,
    readonly error: (message: string, extra?: { readonly [key: string]: unknown, ... }) => void,
    readonly warn: (message: string, extra?: { readonly [key: string]: unknown, ... }) => void,
    readonly debug: (message: string, extra?: { readonly [key: string]: unknown, ... }) => void,
    readonly namespace: (namespace: string, level?: LogLevel) => Logger,
    readonly setLogLevel: (level: LogLevel) => void,
  };

  declare export type RetryOptions = {
    readonly maxRetryTime?: number,
    readonly initialRetryTime?: number,
    readonly factor?: number,
    readonly multiplier?: number,
    readonly retries?: number,
    readonly restartOnFailure?: (error: Error) => Promise<boolean>,
  };

  /**
   * The commonly used `tls.connect` options. It is inexact because the whole
   * object is handed over to `tls.connect`, which accepts many more.
   */
  declare export type SSLOptions = {
    readonly ca?: string | NodeBuffer | ReadonlyArray<string | NodeBuffer>,
    readonly cert?: string | NodeBuffer | ReadonlyArray<string | NodeBuffer>,
    readonly key?: string | NodeBuffer | ReadonlyArray<string | NodeBuffer>,
    readonly passphrase?: string,
    readonly pfx?: string | NodeBuffer,
    readonly rejectUnauthorized?: boolean,
    readonly secureProtocol?: string,
    readonly servername?: string,
    ...
  };

  declare export type OauthbearerProviderResponse = { readonly value: string, ... };

  declare export type SASLOptions =
    | {
        readonly mechanism: "plain" | "scram-sha-256" | "scram-sha-512",
        readonly username: string,
        readonly password: string,
      }
    | {
        readonly mechanism: "aws",
        readonly authorizationIdentity: string,
        readonly accessKeyId: string,
        readonly secretAccessKey: string,
        readonly sessionToken?: string,
      }
    | {
        readonly mechanism: "oauthbearer",
        readonly oauthBearerProvider: () => Promise<OauthbearerProviderResponse>,
      };

  declare export type BrokersFunction = () =>
    | ReadonlyArray<string>
    | Promise<ReadonlyArray<string>>;

  declare export type KafkaConfig = {
    readonly brokers: ReadonlyArray<string> | BrokersFunction,
    readonly ssl?: boolean | SSLOptions,
    readonly sasl?: SASLOptions,
    readonly clientId?: string,
    readonly connectionTimeout?: number,
    readonly authenticationTimeout?: number,
    readonly reauthenticationThreshold?: number,
    readonly requestTimeout?: number,
    readonly enforceRequestTimeout?: boolean,
    readonly retry?: RetryOptions,
    readonly logLevel?: LogLevel,
    readonly logCreator?: LogCreator,
  };

  declare export type CompressionType = 0 | 1 | 2 | 3 | 4;

  declare export var CompressionTypes: {
    readonly None: 0,
    readonly GZIP: 1,
    readonly Snappy: 2,
    readonly LZ4: 3,
    readonly ZSTD: 4,
  };

  /**
   * Codecs are registered by assigning to this object, e.g.
   * `CompressionCodecs[CompressionTypes.Snappy] = SnappyCodec`.
   */
  declare export var CompressionCodecs: {
    [type: number]: () => any,
    ...
  };

  declare export type IHeaders = {
    readonly [key: string]: NodeBuffer | string | ReadonlyArray<NodeBuffer | string> | void,
    ...
  };

  /**
   * A message to be produced. Consumed messages are of type `KafkaMessage`.
   */
  declare export type Message = {
    readonly key?: NodeBuffer | string | null,
    readonly value: NodeBuffer | string | null,
    readonly partition?: number,
    readonly headers?: IHeaders,
    readonly timestamp?: string,
  };

  /**
   * A consumed message. Brokers older than 0.11 send message sets, which have
   * a `size` and no `headers`; newer ones send record batches, which are the
   * other way around.
   */
  declare export type KafkaMessage = {
    readonly key: NodeBuffer | null,
    readonly value: NodeBuffer | null,
    readonly timestamp: string,
    readonly attributes: number,
    readonly offset: string,
    readonly headers?: IHeaders,
    readonly size?: number,
  };

  declare export type PartitionMetadata = {
    readonly partitionErrorCode: number,
    readonly partitionId: number,
    readonly leader: number,
    readonly replicas: Array<number>,
    readonly isr: Array<number>,
    readonly offlineReplicas?: Array<number>,
  };

  declare export type PartitionerArgs = {
    readonly topic: string,
    readonly partitionMetadata: Array<PartitionMetadata>,
    readonly message: Message,
  };

  declare export type ICustomPartitioner = () => (args: PartitionerArgs) => number;

  declare export var Partitioners: {
    readonly DefaultPartitioner: ICustomPartitioner,
    readonly LegacyPartitioner: ICustomPartitioner,
    /**
     * @deprecated Use DefaultPartitioner instead
     */
    readonly JavaCompatiblePartitioner: ICustomPartitioner,
  };

  declare export type PartitionOffset = {
    readonly partition: number,
    readonly offset: string,
  };

  declare export type TopicOffsets = {
    readonly topic: string,
    readonly partitions: ReadonlyArray<PartitionOffset>,
  };

  declare export type Offsets = {
    readonly topics: ReadonlyArray<TopicOffsets>,
  };

  declare export type TopicPartitions = {
    readonly topic: string,
    readonly partitions: Array<number>,
  };

  declare export type TopicPartitionOffset = {
    readonly topic: string,
    readonly partition: number,
    readonly offset: string,
  };

  declare export type TopicPartitionOffsetAndMetadata = {
    readonly topic: string,
    readonly partition: number,
    readonly offset: string,
    readonly metadata?: string | null,
  };

  declare export type InstrumentationEvent<T> = {
    readonly id: string,
    readonly type: string,
    readonly timestamp: number,
    readonly payload: T,
  };

  declare export type RemoveInstrumentationEventListener = () => void;

  declare export type ProducerConfig = {
    readonly createPartitioner?: ICustomPartitioner,
    readonly retry?: RetryOptions,
    readonly metadataMaxAge?: number,
    readonly allowAutoTopicCreation?: boolean,
    readonly idempotent?: boolean,
    readonly transactionalId?: string,
    readonly transactionTimeout?: number,
    readonly maxInFlightRequests?: number,
  };

  declare export type ProducerRecord = {
    readonly topic: string,
    readonly messages: ReadonlyArray<Message>,
    readonly acks?: number,
    readonly timeout?: number,
    readonly compression?: CompressionType,
  };

  declare export type TopicMessages = {
    readonly topic: string,
    readonly messages: ReadonlyArray<Message>,
  };

  declare export type ProducerBatch = {
    readonly acks?: number,
    readonly timeout?: number,
    readonly compression?: CompressionType,
    readonly topicMessages?: ReadonlyArray<TopicMessages>,
  };

  declare export type RecordMetadata = {
    readonly topicName: string,
    readonly partition: number,
    readonly errorCode: number,
    readonly offset?: string,
    readonly timestamp?: string,
    readonly baseOffset?: string,
    readonly logAppendTime?: string,
    readonly logStartOffset?: string,
  };

  declare export type Transaction = {
    readonly send: (record: ProducerRecord) => Promise<Array<RecordMetadata>>,
    readonly sendBatch: (batch: ProducerBatch) => Promise<Array<RecordMetadata>>,
    readonly sendOffsets: (offsets: {
      readonly consumerGroupId: string,
      readonly topics: ReadonlyArray<TopicOffsets>,
    }) => Promise<void>,
    readonly commit: () => Promise<void>,
    readonly abort: () => Promise<void>,
    readonly isActive: () => boolean,
  };

  declare export type ProducerEvents = {
    readonly CONNECT: "producer.connect",
    readonly DISCONNECT: "producer.disconnect",
    readonly REQUEST: "producer.network.request",
    readonly REQUEST_TIMEOUT: "producer.network.request_timeout",
    readonly REQUEST_QUEUE_SIZE: "producer.network.request_queue_size",
  };

  declare export type Producer = {
    readonly connect: () => Promise<void>,
    readonly disconnect: () => Promise<void>,
    readonly isIdempotent: () => boolean,
    readonly send: (record: ProducerRecord) => Promise<Array<RecordMetadata>>,
    readonly sendBatch: (batch: ProducerBatch) => Promise<Array<RecordMetadata>>,
    readonly transaction: () => Promise<Transaction>,
    readonly events: ProducerEvents,
    readonly on: (
      eventName: Values<ProducerEvents>,
      listener: (event: InstrumentationEvent<any>) => unknown
    ) => RemoveInstrumentationEventListener,
    readonly logger: () => Logger,
  };

  declare export type ConsumerConfig = {
    readonly groupId: string,
    readonly partitionAssigners?: ReadonlyArray<PartitionAssigner>,
    readonly metadataMaxAge?: number,
    readonly sessionTimeout?: number,
    readonly rebalanceTimeout?: number,
    readonly heartbeatInterval?: number,
    readonly maxBytesPerPartition?: number,
    readonly minBytes?: number,
    readonly maxBytes?: number,
    readonly maxWaitTimeInMs?: number,
    readonly retry?: RetryOptions,
    readonly allowAutoTopicCreation?: boolean,
    readonly maxInFlightRequests?: number,
    readonly readUncommitted?: boolean,
    readonly rackId?: string,
  };

  declare export type Assigner = {
    readonly name: string,
    readonly version: number,
    readonly assign: (group: {
      readonly members: Array<{ readonly memberId: string, readonly memberMetadata: NodeBuffer }>,
      readonly topics: Array<string>,
    }) => Promise<Array<{ readonly memberId: string, readonly memberAssignment: NodeBuffer }>>,
    readonly protocol: (subscription: { readonly topics: Array<string> }) => {
      readonly name: string,
      readonly metadata: NodeBuffer,
    },
  };

  declare export type PartitionAssigner = (config: {
    // The internal Cluster class
    readonly cluster: any,
    readonly groupId: string,
    readonly logger: Logger,
  }) => Assigner;

  declare export var PartitionAssigners: {
    readonly roundRobin: PartitionAssigner,
  };

  declare export type Batch = {
    readonly topic: string,
    readonly partition: number,
    readonly highWatermark: string,
    readonly messages: Array<KafkaMessage>,
    readonly isEmpty: () => boolean,
    readonly firstOffset: () => string | null,
    readonly lastOffset: () => string,
    readonly offsetLag: () => string,
    readonly offsetLagLow: () => string,
  };

  declare export type EachMessagePayload = {
    readonly topic: string,
    readonly partition: number,
    readonly message: KafkaMessage,
    readonly heartbeat: () => Promise<void>,
    readonly pause: () => () => void,
  };

  declare export type EachBatchPayload = {
    readonly batch: Batch,
    readonly resolveOffset: (offset: string) => void,
    readonly heartbeat: () => Promise<void>,
    readonly pause: () => () => void,
    readonly commitOffsetsIfNecessary: (offsets?: Offsets) => Promise<void>,
    readonly uncommittedOffsets: () => Offsets,
    readonly isRunning: () => boolean,
    readonly isStale: () => boolean,
  };

  declare export type EachMessageHandler = (payload: EachMessagePayload) => Promise<void>;
  declare export type EachBatchHandler = (payload: EachBatchPayload) => Promise<void>;

  declare export type ConsumerRunConfig = {
    readonly autoCommit?: boolean,
    readonly autoCommitInterval?: number | null,
    readonly autoCommitThreshold?: number | null,
    readonly eachBatchAutoResolve?: boolean,
    readonly partitionsConsumedConcurrently?: number,
    readonly eachBatch?: EachBatchHandler,
    readonly eachMessage?: EachMessageHandler,
  };

  declare export type ConsumerSubscribeTopics = {
    readonly topics: ReadonlyArray<string | RegExp>,
    readonly fromBeginning?: boolean,
  };

  /**
   * @deprecated Replaced by ConsumerSubscribeTopics
   */
  declare export type ConsumerSubscribeTopic = {
    readonly topic: string | RegExp,
    readonly fromBeginning?: boolean,
  };

  declare export type GroupDescription = {
    readonly groupId: string,
    readonly members: Array<{
      readonly clientHost: string,
      readonly clientId: string,
      readonly memberId: string,
      readonly memberAssignment: NodeBuffer,
      readonly memberMetadata: NodeBuffer,
    }>,
    readonly protocol: string,
    readonly protocolType: string,
    readonly state:
      | "Unknown"
      | "PreparingRebalance"
      | "CompletingRebalance"
      | "Stable"
      | "Dead"
      | "Empty",
  };

  declare export type ConsumerEvents = {
    readonly HEARTBEAT: "consumer.heartbeat",
    readonly COMMIT_OFFSETS: "consumer.commit_offsets",
    readonly GROUP_JOIN: "consumer.group_join",
    readonly FETCH_START: "consumer.fetch_start",
    readonly FETCH: "consumer.fetch",
    readonly START_BATCH_PROCESS: "consumer.start_batch_process",
    readonly END_BATCH_PROCESS: "consumer.end_batch_process",
    readonly CONNECT: "consumer.connect",
    readonly DISCONNECT: "consumer.disconnect",
    readonly STOP: "consumer.stop",
    readonly CRASH: "consumer.crash",
    readonly REBALANCING: "consumer.rebalancing",
    readonly RECEIVED_UNSUBSCRIBED_TOPICS: "consumer.received_unsubscribed_topics",
    readonly REQUEST: "consumer.network.request",
    readonly REQUEST_TIMEOUT: "consumer.network.request_timeout",
    readonly REQUEST_QUEUE_SIZE: "consumer.network.request_queue_size",
  };

  declare export type ConsumerCrashEvent = InstrumentationEvent<{
    readonly error: Error,
    readonly groupId: string,
    readonly restart: boolean,
  }>;

  declare export type Consumer = {
    readonly connect: () => Promise<void>,
    readonly disconnect: () => Promise<void>,
    readonly subscribe: (
      subscription: ConsumerSubscribeTopics | ConsumerSubscribeTopic
    ) => Promise<void>,
    readonly stop: () => Promise<void>,
    readonly run: (config?: ConsumerRunConfig) => Promise<void>,
    readonly commitOffsets: (
      topicPartitions: ReadonlyArray<TopicPartitionOffsetAndMetadata>
    ) => Promise<void>,
    readonly seek: (topicPartitionOffset: TopicPartitionOffset) => void,
    readonly describeGroup: () => Promise<GroupDescription>,
    readonly pause: (
      topics: ReadonlyArray<{
        readonly topic: string,
        readonly partitions?: ReadonlyArray<number>,
      }>
    ) => void,
    readonly paused: () => Array<TopicPartitions>,
    readonly resume: (
      topics: ReadonlyArray<{
        readonly topic: string,
        readonly partitions?: ReadonlyArray<number>,
      }>
    ) => void,
    readonly events: ConsumerEvents,
    // Event payloads are not covered: annotate the event, for example with
    // ConsumerCrashEvent, to have its payload checked.
    readonly on: (
      eventName: Values<ConsumerEvents>,
      listener: (event: InstrumentationEvent<any>) => unknown
    ) => RemoveInstrumentationEventListener,
    readonly logger: () => Logger,
  };

  declare export class Kafka {
    constructor(config: KafkaConfig): void;
    producer(config?: ProducerConfig): Producer;
    consumer(config: ConsumerConfig): Consumer;
    logger(): Logger;
  }

  declare export class KafkaJSError extends Error {
    constructor(
      error: Error | string,
      metadata?: { readonly retriable?: boolean, readonly cause?: Error, ... }
    ): void;
    readonly retriable: boolean;
    readonly helpUrl?: string;
  }

  declare export class KafkaJSNonRetriableError extends KafkaJSError {
    constructor(error: Error | string, metadata?: { readonly cause?: Error, ... }): void;
  }

  declare export class KafkaJSProtocolError extends KafkaJSError {
    constructor(error: Error | string, metadata?: { readonly retriable?: boolean, ... }): void;
    readonly code: number;
    readonly type: string;
  }

  declare export class KafkaJSNumberOfRetriesExceeded extends KafkaJSNonRetriableError {
    constructor(
      error: Error,
      metadata: { readonly retryCount: number, readonly retryTime: number, ... }
    ): void;
    readonly retryCount: number;
    readonly retryTime: number;
  }

  declare export class KafkaJSConnectionError extends KafkaJSError {
    constructor(
      error: Error | string,
      metadata?: { readonly broker?: string, readonly code?: string, ... }
    ): void;
    readonly broker?: string;
    readonly code?: string;
  }
}
