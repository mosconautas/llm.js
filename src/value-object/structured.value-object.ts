import { Usage } from "./usage.value-object";

export class Structured<T> {
    public readonly model: string;
    public readonly provider: string;
    public readonly data: T;
    public readonly usage: Usage | null;

    constructor(props: Structured.Props<T>) {
        this.model = props.model;
        this.provider = props.provider;
        this.data = props.data;
        this.usage = props.usage ?? null;
    }
}

export namespace Structured {
    export interface Props<T> {
        model: string;
        provider: string;
        data: T;
        usage?: Usage | null;
    }
}
