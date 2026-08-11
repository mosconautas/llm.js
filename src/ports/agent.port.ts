import { AgentRun, Prompt } from "../value-object";
import { ILlm } from "./llm.port";

export interface IAgent {
    run(request: IAgent.Request): Promise<AgentRun>;
}

export namespace IAgent {
    export interface Request {
        prompt: Prompt;
        options?: ILlm.Options;
        maxSteps?: number;
    }
}
