import { Message } from "./message.value-object";

export class Prompt {
    public readonly messages: readonly Message[];

    public get isEmpty(): boolean {
        return this.messages.length === 0;
    }

    constructor(messages: readonly Message[] = []) {
        this.messages = messages;
    }

    public add(message: Message): Prompt {
        return new Prompt([...this.messages, message]);
    }

    public system(content: string): Prompt {
        return this.add(Message.system(content));
    }

    public user(content: string): Prompt {
        return this.add(Message.user(content));
    }

    public assistant(content: string): Prompt {
        return this.add(Message.assistant(content));
    }

    public static system(content: string): Prompt {
        return new Prompt([Message.system(content)]);
    }

    public static user(content: string): Prompt {
        return new Prompt([Message.user(content)]);
    }
}
