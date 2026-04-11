import { motion } from "framer-motion";

function SocialProof(){

return(

<section className="py-12 border-y border-slate-200 bg-white">

<div className="max-w-7xl mx-auto px-6 text-center">

<p className="text-sm font-semibold tracking-wider uppercase text-slate-400 mb-8">

Trusted by candidates hired at leading companies

</p>

<motion.div 
initial={{ opacity: 0 }}
whileInView={{ opacity: 1 }}
viewport={{ once: true }}
transition={{ duration: 1 }}
className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
>

<h3 className="text-2xl font-bold tracking-tighter text-slate-800">Google</h3>
<h3 className="text-2xl font-bold text-slate-800">amazon</h3>
<h3 className="text-2xl font-extrabold text-slate-800">META</h3>
<h3 className="text-2xl font-semibold text-slate-800">Microsoft</h3>
<h3 className="text-2xl font-bold tracking-tight text-red-600">NETFLIX</h3>

</motion.div>

</div>

</section>

)

}

export default SocialProof