import { ToolInvocation } from "./tool-invocation.value-object";
import { Usage } from "./usage.value-object";

export class AgentRun {
    public readonly model: string;
    public readonly provider: string;
    public readonly output: string;
    public readonly steps: readonly ToolInvocation[];
    public readonly usage: Usage | null;

    public get toolCallCount(): number {
        return this.steps.length;
    }

    constructor(props: AgentRun.Props) {
        this.model = props.model;
        this.provider = props.provider;
        this.output = props.output;
        this.steps = props.steps;
        this.usage = props.usage ?? null;
    }
}

export namespace AgentRun {
    export interface Props {
        model: string;
        provider: string;
        output: string;
        steps: readonly ToolInvocation[];
        usage?: Usage | null;
    }
}
