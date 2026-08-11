export class LlmException extends Error {
    constructor(message: string) {
        super(message);
        this.name = new.target.name;
    }
}

export class LlmEmptyResponseException extends LlmException {
    constructor() {
        super("LLM returned an empty response");
    }
}

export class LlmStructuredOutputException extends LlmException {
    constructor(public readonly cause?: unknown) {
        super("LLM failed to produce a valid structured output");
    }
}
