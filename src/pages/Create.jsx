import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { RecipeContext } from "../context/RecipeContextProvider.jsx";

const nanoid = () => Math.random().toString(36).slice(2, 11);

const CATEGORIES = [
  { value: "", label: "Pick a category" },
  { value: "breakfast", label: "☀️ Breakfast" },
  { value: "lunch", label: "🥗 Lunch" },
  { value: "dinner", label: "🍽️ Dinner" },
  { value: "dessert", label: "🍮 Dessert" },
  { value: "snack", label: "🫙 Snack" },
  { value: "beverage", label: "🍵 Beverage" },
];

const ErrorMsg = ({ message }) =>
  message ? (
    <p className="text-red-500 text-xs font-bold mt-1 flex items-center gap-1"><span>✗</span> {message}</p>
  ) : null;

const inputCls = "w-full bg-white border-2 border-black rounded-none px-4 py-3 text-sm font-medium text-black placeholder-gray-400 outline-none focus:border-yellow-400 focus:ring-0 transition-colors duration-150 shadow-[3px_3px_0px_#000]";
const labelCls = "block text-xs font-black tracking-widest uppercase text-black mb-2";

export default function Create() {
  const { setData } = useContext(RecipeContext);
  const navigate = useNavigate();
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
    defaultValues: { image: "", title: "", chef: "", category: "", description: "", ingredients: "", instructions: "" },
  });

  const [saved, setSaved] = useState(false);
  const imageUrl = watch("image");

  const submitHandler = (recipe) => {
    const newRecipe = { ...recipe, id: nanoid() };
    setData((prev) => [...prev, newRecipe]);
    toast.success("Recipe saved!");
    setSaved(true);
    reset();
    setTimeout(() => navigate("/recipes"), 1500);
  };

  return (
    <div className="max-w-2xl mx-auto px-0 md:px-4">

      {/* Header */}
      <div className="mb-6 md:mb-8">
        <div className="inline-block bg-black text-yellow-400 text-xs font-black tracking-[0.25em] uppercase px-3 py-1 mb-4">
          Recipe Manager
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-black uppercase leading-none tracking-tight">
          New<br />
          <span className="text-white [-webkit-text-stroke:3px_black]">Recipe</span>
        </h1>
      </div>

      {/* Image Preview */}
      {imageUrl && (
        <div className="border-4 border-black mb-6 shadow-[6px_6px_0px_#000] overflow-hidden h-48 md:h-56">
          <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" onError={(e) => (e.target.style.display = "none")} />
        </div>
      )}

      {/* Form */}
      <div className="bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-5 md:p-8 space-y-5 md:space-y-6">

        <div>
          <label className={labelCls}>📸 Image URL</label>
          <input {...register("image", { pattern: { value: /^https?:\/\/.+/, message: "Enter a valid URL" } })} type="url" placeholder="https://example.com/photo.jpg" className={inputCls} />
          <ErrorMsg message={errors.image?.message} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
          <div>
            <label className={labelCls}>✏️ Recipe Title <span className="text-red-500">*</span></label>
            <input {...register("title", { required: "Title is required" })} type="text" placeholder="e.g. Spicy Tacos" className={inputCls} />
            <ErrorMsg message={errors.title?.message} />
          </div>
          <div>
            <label className={labelCls}>🏷️ Category <span className="text-red-500">*</span></label>
            <select {...register("category", { required: "Pick a category" })} className={inputCls}>
              {CATEGORIES.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <ErrorMsg message={errors.category?.message} />
          </div>
        </div>

        <div>
          <label className={labelCls}>👨‍🍳 Chef Name <span className="text-red-500">*</span></label>
          <input {...register("chef", { required: "Chef name is required" })} type="text" placeholder="e.g. Sanjeev Kapoor" className={inputCls} />
          <ErrorMsg message={errors.chef?.message} />
        </div>

        <div>
          <label className={labelCls}>📝 Description</label>
          <textarea {...register("description")} placeholder="What makes this dish special?" rows={3} className={`${inputCls} resize-none leading-relaxed`} />
        </div>

        <div className="border-t-4 border-dashed border-black" />

        <div className="bg-green-400 border-4 border-black p-4 md:p-5 shadow-[4px_4px_0px_#000]">
          <label className={labelCls}>🥕 Ingredients <span className="text-red-500">*</span></label>
          <p className="text-xs font-bold text-black mb-2 opacity-60 uppercase tracking-wide">Separate with commas</p>
          <textarea {...register("ingredients", { required: "Ingredients are required" })} placeholder="2 cups flour, 1 tsp salt, 3 eggs…" rows={3} className="w-full bg-white border-2 border-black px-4 py-3 text-sm font-medium text-black placeholder-gray-400 outline-none focus:border-yellow-400 resize-none leading-relaxed transition-colors" />
          <ErrorMsg message={errors.ingredients?.message} />
        </div>

        <div className="bg-blue-400 border-4 border-black p-4 md:p-5 shadow-[4px_4px_0px_#000]">
          <label className={labelCls}>📋 Instructions <span className="text-red-500">*</span></label>
          <p className="text-xs font-bold text-black mb-2 opacity-60 uppercase tracking-wide">Separate with commas</p>
          <textarea {...register("instructions", { required: "Instructions are required" })} placeholder="Preheat oven to 180°C, Mix ingredients, Bake for 30 min…" rows={4} className="w-full bg-white border-2 border-black px-4 py-3 text-sm font-medium text-black placeholder-gray-400 outline-none focus:border-yellow-400 resize-none leading-relaxed transition-colors" />
          <ErrorMsg message={errors.instructions?.message} />
        </div>

        <div className="flex items-center justify-between pt-2">
          <button type="button" onClick={() => reset()} className="text-sm font-black uppercase text-black underline underline-offset-4 hover:text-red-500 transition-colors">
            Clear
          </button>
          <button
            onClick={handleSubmit(submitHandler)}
            disabled={saved}
            className={`px-6 md:px-8 py-3 text-xs md:text-sm font-black uppercase tracking-widest border-4 border-black shadow-[5px_5px_0px_#000] transition-all duration-150 active:shadow-none active:translate-x-1 active:translate-y-1 ${saved ? "bg-green-400 text-black cursor-default" : "bg-black text-yellow-400 hover:bg-yellow-400 hover:text-black"}`}
          >
            {saved ? "✓ Redirecting…" : "Save Recipe →"}
          </button>
        </div>

      </div>

      <p className="text-black text-xs font-black uppercase tracking-widest text-center mt-5 opacity-40">
        Fields marked * are required
      </p>
    </div>
  );
}