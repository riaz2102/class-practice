import Image from "next/image";

const page = () => {
  return (
    <div>
      <div className="mt-12 bg-gray-100">
        <div className="flex justify-between items-center container mx-auto px-10">
          <div>
            <h3 className="font-stretch-50% text-3xl text-blue-600 py-4">
              Hello , Welcome
            </h3>
            <h1 className="font-semibold text-6xl text-blue-950">
              This Is About page
            </h1>
            <p className="font-medium py-4 text-gray-800 mt-2">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia
              reprehenderit ipsum omnis, ut assumenda dolorum vitae magni
              sapiente consequatur recusandae, saepe obcaecati corrupti nam eum
              quod aliquam aliquid nihil non.
            </p>
            <div>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold shadow-md">
                Contact us
              </button>
            </div>
          </div>

          <div className="">
            <div className="w-90">
              <Image
                src={"/WD-D-banner.jpg"}
                alt="WD-D-banner.jpg"
                width={700}
                height={400}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
