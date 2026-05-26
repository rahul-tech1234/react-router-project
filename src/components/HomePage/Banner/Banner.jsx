import BannerImg from "../../../assets/images/hero.png";
const Banner = () => {
    return (
        <div className="min-h-[80vh] text-center space-y-8 pt-10">
              <h2 className="font-bold text-3xl">We Bulid <br /> <span className="text-purple-500">productive</span> Apps </h2>
              <p className="text-gray-500 max-w-[50%] mx-auto">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Maxime doloremque eum vero iste laborum iure praesentium, eaque sequi minus ipsam atque, placeat ab molestiae quae voluptate porro. Possimus, sunt adipisci?</p>             
              <div className="flex justify-center gap-2">
              <button className="btn">Play Store</button>
              <button className="btn">Play Store</button>
              </div>
              <img src={BannerImg} alt="" className=" mx-auto" />
        </div>
    );
};

export default Banner;