// recommended-item.tsx

const RecommendedItem = ({ item }: any) => {
  return (
    <div className="min-w-[320px] w-[320px] bg-[#111] rounded-xl overflow-hidden border border-gray-800 hover:scale-[1.02] transition-all cursor-pointer">
      <img
        src={item.image}
        className="w-full h-40 object-cover"
        alt={item.title}
      />

      <div className="p-4">
        <p className="text-sm text-gray-400">{item.subtitle}</p>
        <h3 className="text-lg font-semibold text-white leading-tight mt-1">
          {item.title}
        </h3>
      </div>
    </div>
  );
};

export default RecommendedItem;
