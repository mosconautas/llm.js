export class Message {
    public readonly role: Message.Role;
    public readonly content: string;

    constructor(props: Message.Props) {
        this.role = props.role;
        this.content = props.content;
    }

    public static system(content: string): Message {
        return new Message({ role: Message.Role.System, content: content });
    }

    public static user(content: string): Message {
        return new Message({ role: Message.Role.User, content: content });
    }

    public static assistant(content: string): Message {
        return new Message({ role: Message.Role.Assistant, content: content });
    }
}

export namespace Message {
    export enum Role {
        System = "system",
        User = "user",
        Assistant = "assistant",
    }

    export interface Props {
        role: Role;
        content: string;
    }
}
