import { FaRobot,FaChartLine,FaBriefcase,FaCheckCircle } from "react-icons/fa"
import { motion } from "framer-motion"

function FeaturesSection(){

const features=[

{
title:"AI Resume Suggestions",
desc:"Our AI analyzes your resume and suggests improvements.",
icon:<FaRobot/>
},

{
title:"ATS Compatibility Check",
desc:"Ensure your resume passes Applicant Tracking Systems.",
icon:<FaChartLine/>
},

{
title:"Skill Gap Analysis",
desc:"Find missing skills required for your target jobs.",
icon:<FaCheckCircle/>
},

{
title:"Smart Job Matching",
desc:"Get job recommendations based on your skills.",
icon:<FaBriefcase/>
}

]

return(

<section id="features" className="py-24 bg-gray-100">

<div className="max-w-6xl mx-auto">

<h2 className="text-3xl font-bold text-center mb-16">

What Our AI Resume Analyzer Does

</h2>

<div className="grid md:grid-cols-4 gap-8">

{features.map((f,i)=>(

<motion.div
key={i}
whileHover={{scale:1.05}}
className="bg-white p-6 rounded-xl shadow"
>

<div className="text-indigo-600 text-2xl mb-3">
{f.icon}
</div>

<h3 className="font-semibold mb-2">
{f.title}
</h3>

<p className="text-gray-600 text-sm">
{f.desc}
</p>

</motion.div>

))}

</div>

</div>

</section>

)

}

export default FeaturesSection