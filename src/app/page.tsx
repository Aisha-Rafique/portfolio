import Image from "next/image";
import Header from "@/components/header/page";
import profile from "/public/assets/images/Aisha.jpeg";
import Footer from "@/components/footer/page";
import Experience from "@/components/experience/page";

export default function Home() {
  return (
    <>
      <Header />
      {/* main section */}
      <main className="container mx-auto py-10">
        <div className="flex items-center">
          {/* <div className="basis-1/3">
            <Image
              className="grayscale rounded"
              src={profile}
              alt="Profile picture of Aisha"
              width={300}
              height={300}
              priority
            />
          </div> */}
          {/* <div className="basis-2/3"> */}
          <div className="text-center mx-auto">
            <h2>Hello, I'm <span className="title">Aisha!</span>
            </h2>
            <p>Front-end developer & designer based in Germany</p>
            {/* <p>Software Engineer with a passion for creating innovative solutions.</p> */}
          </div>
        </div>
        {/* Experience */}
        <Experience />
        <Footer />
      </main>
    </>
  );
}
