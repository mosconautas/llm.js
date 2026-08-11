import { z } from "zod";

export class AgentTool<S extends z.ZodTypeAny = z.ZodTypeAny> {
    public readonly name: string;
    public readonly description: string;
    public readonly schema: S;

    private readonly _handler: (input: z.infer<S>) => Promise<string> | string;

    constructor(props: AgentTool.Props<S>) {
        this.name = props.name;
        this.description = props.description;
        this.schema = props.schema;

        this._handler = props.handler;
    }

    public run(input: z.infer<S>): Promise<string> {
        return Promise.resolve(this._handler(input));
    }
}

export namespace AgentTool {
    export interface Props<S extends z.ZodTypeAny> {
        name: string;
        schema: S;
        description: string;
        handler: (input: z.infer<S>) => Promise<string> | string;
    }
}
