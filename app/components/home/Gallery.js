import Image from "next/image";
import { FiMapPin } from "react-icons/fi";
import SectionHeading from "../SectionHeading";

const photos = [
  {
    src: "/images/gallery/gallery-1.jpg",
    title: "Iftar Food Distribution",
    place: "Kamalapur, Dhaka",
  },
  {
    src: "/images/gallery/gallery-2.jpg",
    title: "Monsoon Tree Plantation",
    place: "Savar, Dhaka",
  },
  {
    src: "/images/gallery/gallery-3.jpg",
    title: "Riverbank Cleanup",
    place: "Sadarghat, Dhaka",
  },
  {
    src: "/images/gallery/gallery-4.jpg",
    title: "Blood Donation Camp",
    place: "Shahbagh, Dhaka",
  },
  {
    src: "/images/gallery/gallery-5.jpg",
    title: "Free Weekend School",
    place: "Korail, Dhaka",
  },
  {
    src: "/images/gallery/gallery-6.jpg",
    title: "Flood Relief Packing",
    place: "Banani, Dhaka",
  },
];

export default function Gallery() {
  return (
    <section className="bg-base-200 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeading
          eyebrow="Moments that matter"
          title="Our community in action"
          subtitle="A look back at events our volunteers have made happen across the city."
        />

        <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <figure
              key={photo.src}
              className="group relative aspect-[4/3] rounded-box overflow-hidden shadow-md"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />

              {/* Caption: always visible on phones, slides up on hover on larger screens */}
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 text-white transition duration-300 sm:translate-y-full sm:group-hover:translate-y-0">
                <p className="text-lg font-bold">{photo.title}</p>
                <p className="mt-1 flex items-center gap-1 text-sm opacity-90">
                  <FiMapPin /> {photo.place}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}