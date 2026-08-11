import { Usage } from "./usage.value-object";

export class Completion {
    public readonly model: string;
    public readonly provider: string;
    public readonly text: string;
    public readonly usage: Usage | null;

    constructor(props: Completion.Props) {
        this.model = props.model;
        this.provider = props.provider;
        this.text = props.text;
        this.usage = props.usage ?? null;
    }
}

export namespace Completion {
    export interface Props {
        model: string;
        provider: string;
        text: string;
        usage?: Usage | null;
    }
}
