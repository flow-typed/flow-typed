// @flow
import { describe, it } from "flow-typed-test";
import type {
  EachMessagePayload,
  Message,
  SSLOptions,
} from "kafkajs";

// Later versions of Flow don't have a builtin Buffer to test with
describe("Buffer", () => {
  it("is accepted in messages", () => {
    const messages: Array<Message> = [
      { key: Buffer.from("key"), value: Buffer.from("value") },
      {
        value: "value",
        headers: { trace: Buffer.from("1"), list: ["a", Buffer.from("b")] },
      },
    ];
  });

  it("is the only object accepted in messages", () => {
    // $FlowExpectedError[incompatible-type] - value has to be serialized
    const objectValue: Message = { value: { id: 1 } };
    // $FlowExpectedError[incompatible-type] - header values are not numbers
    const numericHeader: Message = { value: "value", headers: { id: 1 } };
  });

  it("is accepted in the SSL options", () => {
    const ssl: SSLOptions = { ca: [Buffer.from("ca")], key: Buffer.from("key") };
    // $FlowExpectedError[incompatible-type]
    const badCa: SSLOptions = { ca: 1 };
  });

  it("is the type of consumed keys and values", () => {
    const handler = async ({ message }: EachMessagePayload) => {
      const value: Buffer | null = message.value;
      const key: Buffer | null = message.key;
      // $FlowExpectedError[incompatible-type] - value is not a string
      const text: string | null = message.value;
    };
  });
});
