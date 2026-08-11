import { z } from "zod";
import { Completion, Prompt, Structured } from "../value-object";

export interface ILlm {
    complete(request: ILlm.Request): Promise<Completion>;
    generate<S extends z.ZodTypeAny>(request: ILlm.StructuredRequest<S>): Promise<Structured<z.infer<S>>>;
}

export namespace ILlm {
    export interface Options {
        temperature?: number;
        maxTokens?: number;
        stop?: string[];
    }

    export interface Request {
        prompt: Prompt;
        options?: Options;
    }

    export interface StructuredRequest<S extends z.ZodTypeAny> extends Request {
        schema: S;
        schemaName?: string;
    }
}
