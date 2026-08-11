export class ToolInvocation {
    public readonly name: string;
    public readonly input: unknown;
    public readonly output: string;

    constructor(props: ToolInvocation.Props) {
        this.name = props.name;
        this.input = props.input;
        this.output = props.output;
    }
}

export namespace ToolInvocation {
    export interface Props {
        name: string;
        input: unknown;
        output: string;
    }
}
