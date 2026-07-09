import third from "../../assets/videos/third.mp4";

const AboutVideo = () => {
  return (
    <div className="w-full lg:w-1/2">
      <div className="overflow-hidden rounded-3xl shadow-2xl">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        >
          <source src={third} type="video/mp4" />
        </video>

      </div>
    </div>
  );
};

export default AboutVideo;