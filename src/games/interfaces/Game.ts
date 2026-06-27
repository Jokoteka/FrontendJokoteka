export interface Game {
    id:          number;
    name:        string;
    description: string;
    created_at:  Date;
    updated_at:  Date;
    platform_id: number;
    genre_id:    number;
    pictures:    Picture[];
    genre:       Genre;
    platform:    Genre;
}

export interface Genre {
    id:         number;
    name:       string;
    created_at: Date;
    updated_at: Date;
}

export interface Picture {
    id:         number;
    name:       string;
    url:        string;
    created_at: Date;
    updated_at: Date;
    game_id:    number;
}
