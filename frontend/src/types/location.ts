export interface Location {
    latitude: number;
    longitude: number;

    display_name: string;

    country?: string;
    state?: string;
    city?: string;
}