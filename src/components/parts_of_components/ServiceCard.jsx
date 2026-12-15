import useTilt from "../../hooks/useTilt";
function ServiceCard({ index, title, icon }) {
  const { ref: tiltRef, handlers: tiltHandlers } = useTilt();

  return (
    <div key={index} ref={tiltRef} {...tiltHandlers} className="mx-auto xs:w-[250px] w-full">
      <div className="w-full green-pink-gradient p-[1px] rounded-[20px] shadow-card">
        <div className="bg-tertiary rounded-[20px] py-5 px-12 min-h-[280px] flex justify-evenly items-center flex-col">
          <img
            src={icon}
            alt={`Uzelac Light ${title}`}
            title={`Uzelac Light ${title}`}
            className="w-16 h-16 object-contain"
          />
          <h3 className="font-bold text-center text-white text-[20px]">{title}</h3>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
