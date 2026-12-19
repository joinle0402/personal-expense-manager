export interface ValidationError {
    message: string;
    errors: Record<string, string[]>;
}

export interface MessageResponse {
    message: string;
}

export interface PaginationResponse<T> {
    data: T[];
    links: {
        first?: string;
        last?: string;
        next?: string;
        prev?: string;
    };
    meta: {
        current_page: number;
        from: number;
        last_page: number;
        path: string;
        per_page: number;
        to: number;
        total: number;
        links: PaginationMetaLinksResponse[];
    };
}

interface PaginationMetaLinksResponse {
    url?: string;
    label: string;
    page: number;
    active: boolean;
}
