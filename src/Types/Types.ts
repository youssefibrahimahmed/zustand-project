export interface Product {
    id: number;
    category: string;
    collection: string;
    name: string;
    price: number;
    oldPrice: number | null;
    img: string;
    path: string;
    desc: string;
    description?: string;
}

export interface CartItem extends Product {
    quantity: number;
} 