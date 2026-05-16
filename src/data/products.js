// Single source of truth for the product catalogue.
// Edit src/data/products.json to add/change products — no component edits needed.
// Image filenames in the JSON are resolved here to hashed, bundled asset URLs.

import catalogue from './products.json';

const imageModules = import.meta.glob('../assets/*.{jpg,jpeg,png,webp}', {
    eager: true,
    import: 'default',
});

const resolveImage = (filename) => imageModules[`../assets/${filename}`] || '';

export const productCategories = catalogue.categories.map((category) => ({
    ...category,
    products: category.products.map((product) => ({
        ...product,
        imageFile: product.image,
        image: resolveImage(product.image),
    })),
}));

// Backwards-compatible map: { fruits: [...], vegetables: [...], ... }
export const productData = Object.fromEntries(
    productCategories.map((category) => [category.id, category.products])
);

export const getAllProducts = () =>
    productCategories.flatMap((category) => category.products);

export const findProduct = (id) =>
    getAllProducts().find((product) => product.id === id);
