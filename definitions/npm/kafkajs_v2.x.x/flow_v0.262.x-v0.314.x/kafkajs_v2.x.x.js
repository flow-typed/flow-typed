declare module "kafkajs" {
  // Flow has no builtin Buffer since 0.262.0. It is the real one when your project
  // declares it, e.g. with the `node` environment definition, and any otherwise.
  // $FlowFixMe[cannot-resolve-name]
  declare type NodeBuffer = Buffer;

  declare export type LogLevel = 0 | 1 | 2 | 4 | 5;

  declare export var logLevel: {|
    +NOTHING: 0,
    +ERROR: 1,
    +WARN: 2,
    +INFO: 4,
    +DEBUG: 5,
  |};

  declare export type LoggerEntryContent = {
    +timestamp: string,
    +message: string,
    +[key: string]: any,
    ...
  };

  declare export type LogEntry = {|
    +namespace: string,
    +level: LogLevel,
    +label: string,
    +log: LoggerEntryContent,
  |};

  declare export type LogCreator = (level: LogLevel) => (entry: LogEntry) => void;

  declare export type Logger = {|
    +info: (message: string, extra?: { +[key: string]: mixed, ... }) => void,
    +error: (message: string, extra?: { +[key: string]: mixed, ... }) => void,
    +warn: (message: string, extra?: { +[key: string]: mixed, ... }) => void,
    +debug: (message: string, extra?: { +[key: string]: mixed, ... }) => void,
    +namespace: (namespace: string, level?: LogLevel) => Logger,
    +setLogLevel: (level: LogLevel) => void,
  |};

  declare export type RetryOptions = {|
    +maxRetryTime?: number,
    +initialRetryTime?: number,
    +factor?: number,
    +multiplier?: number,
    +retries?: number,
    +restartOnFailure?: (error: Error) => Promise<boolean>,
  |};

  /**
   * The commonly used `tls.connect` options. It is inexact because the whole
   * object is handed over to `tls.connect`, which accepts many more.
   */
  declare export type SSLOptions = {
    +ca?: string | NodeBuffer | $ReadOnlyArray<string | NodeBuffer>,
    +cert?: string | NodeBuffer | $ReadOnlyArray<string | NodeBuffer>,
    +key?: string | NodeBuffer | $ReadOnlyArray<string | NodeBuffer>,
    +passphrase?: string,
    +pfx?: string | NodeBuffer,
    +rejectUnauthorized?: boolean,
    +secureProtocol?: string,
    +servername?: string,
    ...
  };

  declare export type OauthbearerProviderResponse = { +value: string, ... };

  declare export type SASLOptions =
    | {|
        +mechanism: "plain" | "scram-sha-256" | "scram-sha-512",
        +username: string,
        +password: string,
      |}
    | {|
        +mechanism: "aws",
        +authorizationIdentity: string,
        +accessKeyId: string,
        +secretAccessKey: string,
        +sessionToken?: string,
      |}
    | {|
        +mechanism: "oauthbearer",
        +oauthBearerProvider: () => Promise<OauthbearerProviderResponse>,
      |};

  declare export type BrokersFunction = () =>
    | $ReadOnlyArray<string>
    | Promise<$ReadOnlyArray<string>>;

  declare export type KafkaConfig = {|
    +brokers: $ReadOnlyArray<string> | BrokersFunction,
    +ssl?: boolean | SSLOptions,
    +sasl?: SASLOptions,
    +clientId?: string,
    +connectionTimeout?: number,
    +authenticationTimeout?: number,
    +reauthenticationThreshold?: number,
    +requestTimeout?: number,
    +enforceRequestTimeout?: boolean,
    +retry?: RetryOptions,
    +logLevel?: LogLevel,
    +logCreator?: LogCreator,
  |};

  declare export type CompressionType = 0 | 1 | 2 | 3 | 4;

  declare export var CompressionTypes: {|
    +None: 0,
    +GZIP: 1,
    +Snappy: 2,
    +LZ4: 3,
    +ZSTD: 4,
  |};

  /**
   * Codecs are registered by assigning to this object, e.g.
   * `CompressionCodecs[CompressionTypes.Snappy] = SnappyCodec`.
   */
  declare export var CompressionCodecs: {
    [type: number]: () => any,
    ...
  };

  declare export type IHeaders = {
    +[key: string]: NodeBuffer | string | $ReadOnlyArray<NodeBuffer | string> | void,
    ...
  };

  /**
   * A message to be produced. Consumed messages are of type `KafkaMessage`.
   */
  declare export type Message = {|
    +key?: NodeBuffer | string | null,
    +value: NodeBuffer | string | null,
    +partition?: number,
    +headers?: IHeaders,
    +timestamp?: string,
  |};

  /**
   * A consumed message. Brokers older than 0.11 send message sets, which have
   * a `size` and no `headers`; newer ones send record batches, which are the
   * other way around.
   */
  declare export type KafkaMessage = {|
    +key: NodeBuffer | null,
    +value: NodeBuffer | null,
    +timestamp: string,
    +attributes: number,
    +offset: string,
    +headers?: IHeaders,
    +size?: number,
  |};

  declare export type PartitionMetadata = {|
    +partitionErrorCode: number,
    +partitionId: number,
    +leader: number,
    +replicas: Array<number>,
    +isr: Array<number>,
    +offlineReplicas?: Array<number>,
  |};

  declare export type PartitionerArgs = {|
    +topic: string,
    +partitionMetadata: Array<PartitionMetadata>,
    +message: Message,
  |};

  declare export type ICustomPartitioner = () => (args: PartitionerArgs) => number;

  declare export var Partitioners: {|
    +DefaultPartitioner: ICustomPartitioner,
    +LegacyPartitioner: ICustomPartitioner,
    /**
     * @deprecated Use DefaultPartitioner instead
     */
    +JavaCompatiblePartitioner: ICustomPartitioner,
  |};

  declare export type PartitionOffset = {|
    +partition: number,
    +offset: string,
  |};

  declare export type TopicOffsets = {|
    +topic: string,
    +partitions: $ReadOnlyArray<PartitionOffset>,
  |};

  declare export type Offsets = {|
    +topics: $ReadOnlyArray<TopicOffsets>,
  |};

  declare export type TopicPartitions = {|
    +topic: string,
    +partitions: Array<number>,
  |};

  declare export type TopicPartitionOffset = {|
    +topic: string,
    +partition: number,
    +offset: string,
  |};

  declare export type TopicPartitionOffsetAndMetadata = {|
    +topic: string,
    +partition: number,
    +offset: string,
    +metadata?: string | null,
  |};

  declare export type InstrumentationEvent<T> = {|
    +id: string,
    +type: string,
    +timestamp: number,
    +payload: T,
  |};

  declare export type RemoveInstrumentationEventListener = () => void;

  declare export type ProducerConfig = {|
    +createPartitioner?: ICustomPartitioner,
    +retry?: RetryOptions,
    +metadataMaxAge?: number,
    +allowAutoTopicCreation?: boolean,
    +idempotent?: boolean,
    +transactionalId?: string,
    +transactionTimeout?: number,
    +maxInFlightRequests?: number,
  |};

  declare export type ProducerRecord = {|
    +topic: string,
    +messages: $ReadOnlyArray<Message>,
    +acks?: number,
    +timeout?: number,
    +compression?: CompressionType,
  |};

  declare export type TopicMessages = {|
    +topic: string,
    +messages: $ReadOnlyArray<Message>,
  |};

  declare export type ProducerBatch = {|
    +acks?: number,
    +timeout?: number,
    +compression?: CompressionType,
    +topicMessages?: $ReadOnlyArray<TopicMessages>,
  |};

  declare export type RecordMetadata = {|
    +topicName: string,
    +partition: number,
    +errorCode: number,
    +offset?: string,
    +timestamp?: string,
    +baseOffset?: string,
    +logAppendTime?: string,
    +logStartOffset?: string,
  |};

  declare export type Transaction = {|
    +send: (record: ProducerRecord) => Promise<Array<RecordMetadata>>,
    +sendBatch: (batch: ProducerBatch) => Promise<Array<RecordMetadata>>,
    +sendOffsets: (offsets: {|
      +consumerGroupId: string,
      +topics: $ReadOnlyArray<TopicOffsets>,
    |}) => Promise<void>,
    +commit: () => Promise<void>,
    +abort: () => Promise<void>,
    +isActive: () => boolean,
  |};

  declare export type ProducerEvents = {|
    +CONNECT: "producer.connect",
    +DISCONNECT: "producer.disconnect",
    +REQUEST: "producer.network.request",
    +REQUEST_TIMEOUT: "producer.network.request_timeout",
    +REQUEST_QUEUE_SIZE: "producer.network.request_queue_size",
  |};

  declare export type Producer = {|
    +connect: () => Promise<void>,
    +disconnect: () => Promise<void>,
    +isIdempotent: () => boolean,
    +send: (record: ProducerRecord) => Promise<Array<RecordMetadata>>,
    +sendBatch: (batch: ProducerBatch) => Promise<Array<RecordMetadata>>,
    +transaction: () => Promise<Transaction>,
    +events: ProducerEvents,
    +on: (
      eventName: $Values<ProducerEvents>,
      listener: (event: InstrumentationEvent<any>) => mixed
    ) => RemoveInstrumentationEventListener,
    +logger: () => Logger,
  |};

  declare export type ConsumerConfig = {|
    +groupId: string,
    +partitionAssigners?: $ReadOnlyArray<PartitionAssigner>,
    +metadataMaxAge?: number,
    +sessionTimeout?: number,
    +rebalanceTimeout?: number,
    +heartbeatInterval?: number,
    +maxBytesPerPartition?: number,
    +minBytes?: number,
    +maxBytes?: number,
    +maxWaitTimeInMs?: number,
    +retry?: RetryOptions,
    +allowAutoTopicCreation?: boolean,
    +maxInFlightRequests?: number,
    +readUncommitted?: boolean,
    +rackId?: string,
  |};

  declare export type Assigner = {|
    +name: string,
    +version: number,
    +assign: (group: {|
      +members: Array<{| +memberId: string, +memberMetadata: NodeBuffer |}>,
      +topics: Array<string>,
    |}) => Promise<Array<{| +memberId: string, +memberAssignment: NodeBuffer |}>>,
    +protocol: (subscription: {| +topics: Array<string> |}) => {|
      +name: string,
      +metadata: NodeBuffer,
    |},
  |};

  declare export type PartitionAssigner = (config: {|
    // The internal Cluster class
    +cluster: any,
    +groupId: string,
    +logger: Logger,
  |}) => Assigner;

  declare export var PartitionAssigners: {|
    +roundRobin: PartitionAssigner,
  |};

  declare export type Batch = {|
    +topic: string,
    +partition: number,
    +highWatermark: string,
    +messages: Array<KafkaMessage>,
    +isEmpty: () => boolean,
    +firstOffset: () => string | null,
    +lastOffset: () => string,
    +offsetLag: () => string,
    +offsetLagLow: () => string,
  |};

  declare export type EachMessagePayload = {|
    +topic: string,
    +partition: number,
    +message: KafkaMessage,
    +heartbeat: () => Promise<void>,
    +pause: () => () => void,
  |};

  declare export type EachBatchPayload = {|
    +batch: Batch,
    +resolveOffset: (offset: string) => void,
    +heartbeat: () => Promise<void>,
    +pause: () => () => void,
    +commitOffsetsIfNecessary: (offsets?: Offsets) => Promise<void>,
    +uncommittedOffsets: () => Offsets,
    +isRunning: () => boolean,
    +isStale: () => boolean,
  |};

  declare export type EachMessageHandler = (payload: EachMessagePayload) => Promise<void>;
  declare export type EachBatchHandler = (payload: EachBatchPayload) => Promise<void>;

  declare export type ConsumerRunConfig = {|
    +autoCommit?: boolean,
    +autoCommitInterval?: number | null,
    +autoCommitThreshold?: number | null,
    +eachBatchAutoResolve?: boolean,
    +partitionsConsumedConcurrently?: number,
    +eachBatch?: EachBatchHandler,
    +eachMessage?: EachMessageHandler,
  |};

  declare export type ConsumerSubscribeTopics = {|
    +topics: $ReadOnlyArray<string | RegExp>,
    +fromBeginning?: boolean,
  |};

  /**
   * @deprecated Replaced by ConsumerSubscribeTopics
   */
  declare export type ConsumerSubscribeTopic = {|
    +topic: string | RegExp,
    +fromBeginning?: boolean,
  |};

  declare export type GroupDescription = {|
    +groupId: string,
    +members: Array<{|
      +clientHost: string,
      +clientId: string,
      +memberId: string,
      +memberAssignment: NodeBuffer,
      +memberMetadata: NodeBuffer,
    |}>,
    +protocol: string,
    +protocolType: string,
    +state:
      | "Unknown"
      | "PreparingRebalance"
      | "CompletingRebalance"
      | "Stable"
      | "Dead"
      | "Empty",
  |};

  declare export type ConsumerEvents = {|
    +HEARTBEAT: "consumer.heartbeat",
    +COMMIT_OFFSETS: "consumer.commit_offsets",
    +GROUP_JOIN: "consumer.group_join",
    +FETCH_START: "consumer.fetch_start",
    +FETCH: "consumer.fetch",
    +START_BATCH_PROCESS: "consumer.start_batch_process",
    +END_BATCH_PROCESS: "consumer.end_batch_process",
    +CONNECT: "consumer.connect",
    +DISCONNECT: "consumer.disconnect",
    +STOP: "consumer.stop",
    +CRASH: "consumer.crash",
    +REBALANCING: "consumer.rebalancing",
    +RECEIVED_UNSUBSCRIBED_TOPICS: "consumer.received_unsubscribed_topics",
    +REQUEST: "consumer.network.request",
    +REQUEST_TIMEOUT: "consumer.network.request_timeout",
    +REQUEST_QUEUE_SIZE: "consumer.network.request_queue_size",
  |};

  declare export type ConsumerCrashEvent = InstrumentationEvent<{|
    +error: Error,
    +groupId: string,
    +restart: boolean,
  |}>;

  declare export type Consumer = {|
    +connect: () => Promise<void>,
    +disconnect: () => Promise<void>,
    +subscribe: (
      subscription: ConsumerSubscribeTopics | ConsumerSubscribeTopic
    ) => Promise<void>,
    +stop: () => Promise<void>,
    +run: (config?: ConsumerRunConfig) => Promise<void>,
    +commitOffsets: (
      topicPartitions: $ReadOnlyArray<TopicPartitionOffsetAndMetadata>
    ) => Promise<void>,
    +seek: (topicPartitionOffset: TopicPartitionOffset) => void,
    +describeGroup: () => Promise<GroupDescription>,
    +pause: (
      topics: $ReadOnlyArray<{|
        +topic: string,
        +partitions?: $ReadOnlyArray<number>,
      |}>
    ) => void,
    +paused: () => Array<TopicPartitions>,
    +resume: (
      topics: $ReadOnlyArray<{|
        +topic: string,
        +partitions?: $ReadOnlyArray<number>,
      |}>
    ) => void,
    +events: ConsumerEvents,
    // Event payloads are not covered: annotate the event, for example with
    // ConsumerCrashEvent, to have its payload checked.
    +on: (
      eventName: $Values<ConsumerEvents>,
      listener: (event: InstrumentationEvent<any>) => mixed
    ) => RemoveInstrumentationEventListener,
    +logger: () => Logger,
  |};

  declare export class Kafka {
    constructor(config: KafkaConfig): void;
    producer(config?: ProducerConfig): Producer;
    consumer(config: ConsumerConfig): Consumer;
    logger(): Logger;
  }

  declare export class KafkaJSError extends Error {
    constructor(
      error: Error | string,
      metadata?: { +retriable?: boolean, +cause?: Error, ... }
    ): void;
    +retriable: boolean;
    +helpUrl?: string;
  }

  declare export class KafkaJSNonRetriableError extends KafkaJSError {
    constructor(error: Error | string, metadata?: { +cause?: Error, ... }): void;
  }

  declare export class KafkaJSProtocolError extends KafkaJSError {
    constructor(error: Error | string, metadata?: { +retriable?: boolean, ... }): void;
    +code: number;
    +type: string;
  }

  declare export class KafkaJSNumberOfRetriesExceeded extends KafkaJSNonRetriableError {
    constructor(
      error: Error,
      metadata: { +retryCount: number, +retryTime: number, ... }
    ): void;
    +retryCount: number;
    +retryTime: number;
  }

  declare export class KafkaJSConnectionError extends KafkaJSError {
    constructor(
      error: Error | string,
      metadata?: { +broker?: string, +code?: string, ... }
    ): void;
    +broker?: string;
    +code?: string;
  }
}
