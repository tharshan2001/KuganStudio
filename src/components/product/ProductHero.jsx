import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import frameImg from "../../assets/photo-frames.jpg";

const ProductHero = () => {
  return (
    <PageIntro
      title="Frames Collection"
      lead="Choose from classic, coloured, designer and premium wall photo frames to beautifully display your memories."
    >
      <div className="photo-zoom w-full overflow-hidden rounded-xl md:w-1/2">
        <Image
          src={frameImg}
          alt="Framed photographs on a table"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full"
          priority
        />
      </div>
    </PageIntro>
  );
};

export default ProductHero;
