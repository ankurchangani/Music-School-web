const Footer = () => {
  return (
    <footer className="bg-black text-gray-400 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center sm:text-left">
         
          <div>
            <h2 className="text-white text-lg font-semibold mb-4">About Us</h2>
            <p className="text-gray-400 shadow-2xl" >
              Music School is a premier institution dedicated to teaching the
              art and science of music. We nurture talent from the ground up,
              fostering a vibrant community of musicians.
            </p>
          </div>

         
          <div>
            <h2 className="text-white text-lg font-semibold mb-4">Quick Links</h2>
            <ul className="space-y-2">
              {["Home", "About", "Courses", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-white transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h2 className="text-white text-lg font-semibold mb-4">Follow Us</h2>
            <div className="flex justify-center sm:justify-start lg:justify-start space-x-4">
              {["Facebook", "Twitter", "Instagram"].map((platform) => (
                <a
                  href="#"
                  key={platform}
                  className="hover:text-white transition-colors duration-300"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div> 

          
          <div>
            <h2 className="text-white text-lg font-semibold mb-4">Contact Us</h2>
            <p>New Delhi, India</p>
            <p>Delhi 10001</p>
            <p>Email: info@musicschool.com</p>
            <p>Phone: (123) 456-7890</p>
          </div>
        </div>

              
        <p className="text-center text-xs mt-10 border-t border-gray-700 pt-6">
          © 2025 Music School. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
