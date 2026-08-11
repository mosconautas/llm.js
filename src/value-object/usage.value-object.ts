export class Usage {
    public readonly inputTokens: number;
    public readonly outputTokens: number;

    public get totalTokens(): number {
        return this.inputTokens + this.outputTokens;
    }

    constructor(props: Usage.Props) {
        this.inputTokens = props.inputTokens;
        this.outputTokens = props.outputTokens;
    }
}

export namespace Usage {
    export interface Props {
        inputTokens: number;
        outputTokens: number;
    }
}
