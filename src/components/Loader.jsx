const GOLD = "#c98826";

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 w-full">
      <div className="relative flex items-center justify-center">
        <div
          className="w-10 h-10 border-2 rounded-full animate-spin"
          style={{ borderColor: "rgba(201,136,38,0.18)", borderTopColor: GOLD }}
        />
        <div
          className="absolute w-5 h-5 border-2 rounded-full animate-spin"
          style={{
            borderColor: "rgba(201,136,38,0.1)",
            borderBottomColor: GOLD,
            animationDirection: "reverse",
            animationDuration: "0.8s",
          }}
        />
      </div>
      <span
        className="text-[11px] font-mono tracking-[0.25em] uppercase"
        style={{ color: "rgba(201,136,38,0.7)" }}
      >
        {text}
      </span>
    </div>
  );
};

export default Loader;
