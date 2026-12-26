export default function WhyChooseUs() {
  const bentoData = [
    {
      image: "/whychoose/whychoose1.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-2",
    },
    {
      image: "/whychoose/whychoose2.jpg",
      colSpan: "sm:col-span-2",
      rowSpan: "sm:row-span-1",
    },
    {
      image: "/whychoose/whychoose3.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-1",
    },
    {
      image: "/whychoose/whychoose4.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-1",
    },
    {
      image: "/whychoose/whychoose5.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-2",
    },
    {
      image: "/whychoose/whychoose6.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-1",
    },
    {
      image: "/whychoose/whychoose7.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-1",
    },
    {
      image: "/whychoose/whychoose8.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-1",
    },
    {
      image: "/whychoose/whychoose9.jpg",
      colSpan: "sm:col-span-1",
      rowSpan: "sm:row-span-1",
    },
  ];

  return (
    <div className="w-full">
      {/* Section Heading */}
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e3a8a] mb-8 uppercase tracking-tight">
        Why Choose Monad University?
      </h2>

      {/* Bento Grid Layout (9 Images) */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 auto-rows-[200px]">
        {bentoData.map((item, index) => (
          <div
            key={index}
            className={`relative rounded-2xl overflow-hidden group cursor-pointer shadow-md ${item.colSpan} ${item.rowSpan}`}
          >
            <img
              src={item.image}
              alt={`Why Choose Us ${index + 1}`}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/600x400?text=Monad+University";
              }}
            />

            {/* Subtle hover overlay */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
          </div>
        ))}
      </div>
    </div>
  );
}