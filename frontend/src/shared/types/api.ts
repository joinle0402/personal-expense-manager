export interface ValidationError {
    message: string;
    errors: Record<string, string[]>;
}

export interface MessageResponse {
    message: string;
}
