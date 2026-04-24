import React from 'react';

const Footer = () => {
  return (
    <footer className="px-[8%] py-12 bg-text-main text-white">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <div className="text-2xl font-black text-white mb-6">EVENTIFY<span className="text-secondary">.</span></div>
          <p className="text-gray-400 max-w-sm">The world's leading platform for managing professional events and collaborative team experiences.</p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Terms & Conditions</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Support Center</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Connect</h4>
          <div className="flex space-x-4">
             {/* Mock Icons */}
             <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer">In</div>
             <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer">Tw</div>
             <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer">Fb</div>
          </div>
          <p className="mt-6 text-gray-400">contact@eventify.com</p>
        </div>
      </div>
      
      <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Eventify Management Platform. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;