import type { SyntheticEvent } from "react";
import useProductsContext from "../../hooks/useProductsContext";
import type { ProductType } from "../../utils/constants";

export default function CreateProduct() {
  const { createNewProduct } = useProductsContext();

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const values: ProductType = {
      id: Number(formData.get("id")),
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      category: formData.get("category") as string,
      price: Number(formData.get("price")),
      image: formData.get("image") as string,
    };

    console.log(values);

    createNewProduct(values);
  };

  return (
    <>
      <section className="CreateProduct">
        <h2>New Product</h2>
        <div className="form">
          <form onSubmit={handleSubmit}>
            <div>
              <label htmlFor="id">Product ID</label>
              <input
                id="id"
                name="id"
                type="number"
                inputMode="numeric"
                required
              />
            </div>

            <div>
              <label htmlFor="title">Title</label>
              <input
                id="title"
                name="title"
                type="text"
                autoComplete="off"
                required
              />
            </div>

            <div>
              <label htmlFor="description">Description</label>
              <textarea id="description" name="description" required />
            </div>

            <div>
              <label htmlFor="category">Category</label>
              <input id="category" name="category" type="text" required />
            </div>

            <div>
              <label>
                Price
                <input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  inputMode="decimal"
                  required
                />
              </label>
            </div>

            <div>
              <label htmlFor="image">Image URL</label>
              <input
                id="image"
                name="image"
                type="url"
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>
            <button type="submit">Submit</button>
          </form>
        </div>
      </section>
    </>
  );
}
