import { useContext, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { RecipeContext } from "../context/RecipeContextProvider.jsx";

const CATEGORIES = [
  { value: "", label: "Pick a category" },
  { value: "breakfast", label: "☀️ Breakfast" },
  { value: "lunch", label: "🥗 Lunch" },
  { value: "dinner", label: "🍽️ Dinner" },
  { value: "dessert", label: "🍮 Dessert" },
  { value: "snack", label: "🫙 Snack" },
  { value: "beverage", label: "🍵 Beverage" },
];

const inputCls =
  "w-full bg-white border-2 border-black rounded-none px-4 py-3 text-sm font-medium text-black placeholder-gray-400 outline-none focus:border-yellow-400 focus:ring-0 transition-colors duration-150 shadow-[3px_3px_0px_#000]";
const labelCls =
  "block text-xs font-black tracking-widest uppercase text-black mb-2";

const ErrorMsg = ({ message }) =>
  message ? (
    <p className="text-red-500 text-xs font-bold mt-1 flex items-center gap-1">
      <span>✗</span> {message}
    </p>
  ) : null;

const SingleRecipe = () => {
  const { id } = useParams();
  const { data, setData } = useContext(RecipeContext);
  const navigate = useNavigate();
  const recipe = data.find((r) => r.id === id);

  const [editing, setEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: recipe });

  if (!recipe) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16 md:py-24">
        <p className="text-6xl mb-4">🍽️</p>
        <h1 className="text-3xl md:text-4xl font-black uppercase text-black mb-3">
          Recipe Not Found
        </h1>
        <Link
          to="/recipes"
          className="inline-block mt-4 bg-black text-yellow-400 text-xs font-black uppercase tracking-widest px-6 py-3 border-4 border-black shadow-[4px_4px_0px_#facc15] hover:bg-yellow-400 hover:text-black transition-all duration-150"
        >
          ← Back to Recipes
        </Link>
      </div>
    );
  }

  const {
    image,
    title,
    chef,
    category,
    description,
    ingredients,
    instructions,
  } = recipe;

  const handleDelete = () => {
    setData((prev) => prev.filter((r) => r.id !== id));
    toast.success("Recipe deleted!");
    navigate("/recipes");
  };

  const handleUpdate = (updatedData) => {
    setData((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updatedData } : r)),
    );
    toast.success("Recipe updated!");
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="max-w-2xl mx-auto">
        <button
          onClick={() => setEditing(false)}
          className="mb-6 text-xs font-black uppercase tracking-widest text-black underline underline-offset-4 hover:text-red-500 transition-colors"
        >
          ✕ Cancel Edit
        </button>
        <div className="mb-6 md:mb-8">
          <div className="inline-block bg-black text-yellow-400 text-xs font-black tracking-[0.25em] uppercase px-3 py-1 mb-4">
            Editing Recipe
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-black uppercase leading-none tracking-tight">
            Update
            <br />
            <span className="text-white [-webkit-text-stroke:3px_black]">
              Recipe
            </span>
          </h1>
        </div>

        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-5 md:p-8 space-y-5">
          <div>
            <label className={labelCls}>📸 Image URL</label>
            <input
              {...register("image", {
                pattern: {
                  value: /^https?:\/\/.+/,
                  message: "Enter a valid URL",
                },
              })}
              type="url"
              className={inputCls}
            />
            <ErrorMsg message={errors.image?.message} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            <div>
              <label className={labelCls}>
                ✏️ Recipe Title <span className="text-red-500">*</span>
              </label>
              <input
                {...register("title", { required: "Title is required" })}
                type="text"
                className={inputCls}
              />
              <ErrorMsg message={errors.title?.message} />
            </div>
            <div>
              <label className={labelCls}>
                🏷️ Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register("category", { required: "Pick a category" })}
                className={inputCls}
              >
                {CATEGORIES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <ErrorMsg message={errors.category?.message} />
            </div>
          </div>

          <div>
            <label className={labelCls}>
              👨‍🍳 Chef Name <span className="text-red-500">*</span>
            </label>
            <input
              {...register("chef", { required: "Chef name is required" })}
              type="text"
              className={inputCls}
            />
            <ErrorMsg message={errors.chef?.message} />
          </div>

          <div>
            <label className={labelCls}>📝 Description</label>
            <textarea
              {...register("description")}
              rows={3}
              className={`${inputCls} resize-none leading-relaxed`}
            />
          </div>

          <div className="border-t-4 border-dashed border-black" />

          <div className="bg-green-400 border-4 border-black p-4 md:p-5 shadow-[4px_4px_0px_#000]">
            <label className={labelCls}>
              🥕 Ingredients <span className="text-red-500">*</span>
            </label>
            <p className="text-xs font-bold text-black mb-2 opacity-60 uppercase tracking-wide">
              Separate with commas
            </p>
            <textarea
              {...register("ingredients", {
                required: "Ingredients are required",
              })}
              rows={3}
              className="w-full bg-white border-2 border-black px-4 py-3 text-sm font-medium text-black outline-none focus:border-yellow-400 resize-none leading-relaxed transition-colors"
            />
            <ErrorMsg message={errors.ingredients?.message} />
          </div>

          <div className="bg-blue-400 border-4 border-black p-4 md:p-5 shadow-[4px_4px_0px_#000]">
            <label className={labelCls}>
              📋 Instructions <span className="text-red-500">*</span>
            </label>
            <p className="text-xs font-bold text-black mb-2 opacity-60 uppercase tracking-wide">
              Separate with commas
            </p>
            <textarea
              {...register("instructions", {
                required: "Instructions are required",
              })}
              rows={4}
              className="w-full bg-white border-2 border-black px-4 py-3 text-sm font-medium text-black outline-none focus:border-yellow-400 resize-none leading-relaxed transition-colors"
            />
            <ErrorMsg message={errors.instructions?.message} />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-sm font-black uppercase text-black underline underline-offset-4 hover:text-red-500 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit(handleUpdate)}
              className="px-6 md:px-8 py-3 text-xs md:text-sm font-black uppercase tracking-widest border-4 border-black shadow-[5px_5px_0px_#000] bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black transition-all duration-150 active:shadow-none active:translate-x-1 active:translate-y-1"
            >
              Update Recipe →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link
        to="/recipes"
        className="inline-block mb-5 text-xs font-black uppercase tracking-widest text-black underline underline-offset-4 hover:text-yellow-600 transition-colors"
      >
        ← Back to Recipes
      </Link>

      {image && (
        <div className="border-4 border-black shadow-[8px_8px_0px_#000] overflow-hidden h-56 md:h-72 mb-6 md:mb-8">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
            onError={(e) => (e.target.style.display = "none")}
          />
        </div>
      )}

      {/* Header */}
      <div className="mb-4 md:mb-5">
        {category && (
          <span className="inline-block bg-yellow-400 border-2 border-black text-black text-xs font-black uppercase tracking-widest px-3 py-1 mb-3">
            {category}
          </span>
        )}
        <h1 className="text-4xl md:text-6xl font-black uppercase text-black leading-none tracking-tight mb-2">
          {title}
        </h1>
        {chef && (
          <p className="text-sm font-bold text-black opacity-60 uppercase tracking-widest">
            👨‍🍳 By {chef}
          </p>
        )}
      </div>

      {/* Edit / Delete — full width row */}
      <div className="grid grid-cols-2 gap-3 mb-6 md:mb-8">
        <button
          onClick={() => setEditing(true)}
          className="py-3 text-xs font-black uppercase tracking-widest border-4 border-black shadow-[4px_4px_0px_#000] bg-white text-black hover:bg-green-400 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150"
        >
          ✏️ Edit Recipe
        </button>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="py-3 text-xs font-black uppercase tracking-widest border-4 border-black shadow-[4px_4px_0px_#000] bg-black text-white hover:bg-red-500 hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-150"
        >
          🗑 Delete Recipe
        </button>
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="bg-red-100 border-4 border-black shadow-[5px_5px_0px_#000] p-5 md:p-6 mb-6">
          <p className="text-sm font-black uppercase tracking-wide text-black mb-4">
            ⚠️ Are you sure you want to delete this recipe?
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDelete}
              className="flex-1 px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-red-500 text-white border-4 border-black shadow-[3px_3px_0px_#000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-150"
            >
              Yes, Delete
            </button>
            <button
              onClick={() => setShowDeleteConfirm(false)}
              className="flex-1 px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-white text-black border-4 border-black shadow-[3px_3px_0px_#000] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-150"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {description && (
        <div className="bg-white border-4 border-black shadow-[5px_5px_0px_#000] p-5 md:p-6 mb-5 md:mb-6">
          <p className="text-xs font-black uppercase tracking-widest text-black opacity-50 mb-2">
            About
          </p>
          <p className="text-base font-medium text-gray-700 leading-relaxed">
            {description}
          </p>
        </div>
      )}

      {ingredients && (
        <div className="bg-green-400 border-4 border-black shadow-[5px_5px_0px_#000] p-5 md:p-6 mb-5 md:mb-6">
          <p className="text-xs font-black uppercase tracking-widest text-black mb-4">
            🥕 Ingredients
          </p>
          <ul className="space-y-2">
            {ingredients.split(",").map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm font-medium text-black"
              >
                <span className="mt-1.5 w-2 h-2 bg-black rounded-full shrink-0" />
                {item.trim()}
              </li>
            ))}
          </ul>
        </div>
      )}

      {instructions && (
        <div className="bg-blue-400 border-4 border-black shadow-[5px_5px_0px_#000] p-5 md:p-6 mb-8">
          <p className="text-xs font-black uppercase tracking-widest text-black mb-4">
            📋 Instructions
          </p>
          <ol className="space-y-3">
            {instructions.split(",").map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm font-medium text-black"
              >
                <span className="shrink-0 w-6 h-6 bg-black text-yellow-400 text-xs font-black flex items-center justify-center">
                  {i + 1}
                </span>
                {step.trim()}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};

export default SingleRecipe;
