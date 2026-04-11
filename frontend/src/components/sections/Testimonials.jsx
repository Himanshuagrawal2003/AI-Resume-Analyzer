import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";

function Testimonials(){

const testimonials=[
{
name:"Sarah Jenkins",
role:"Software Engineer at Google",
image:"https://i.pravatar.cc/150?u=sarah",
text:"I was struggling to get interviews for 6 months. After using the AI Resume Analyzer, I increased my ATS score from 45% to 92% and landed 4 interviews in a week!"
},
{
name:"Michael Torres",
role:"Marketing Manager",
image:"https://i.pravatar.cc/150?u=michael",
text:"The skill gap analysis feature is a game changer. It told me exactly which keywords I was missing for the Senior Manager roles I was targeting."
},
{
name:"Emily Rodriguez",
role:"UX Designer at Stripe",
image:"https://i.pravatar.cc/150?u=emily",
text:"Amazing tool. It feels like having a professional career coach instantly review your resume. The UI is stunning and the feedback is highly actionable."
}
]

return(

<section className="py-24 bg-slate-50">

<div className="max-w-7xl mx-auto px-6">
<div className="text-center mb-16">
<h2 className="text-4xl font-bold text-slate-900 mb-4">Loved by Job Seekers</h2>
<p className="text-slate-500 max-w-2xl mx-auto">Join thousands of professionals who have optimized their resumes and landed their dream roles.</p>
</div>

<div className="grid md:grid-cols-3 gap-8 text-left">

{testimonials.map((t,i)=>(

<motion.div 
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ delay: i * 0.2 }}
key={i} 
className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative"
>

<Quote className="absolute top-6 right-8 w-8 h-8 text-blue-50 opacity-50 fill-current"/>

<div className="flex mb-4 gap-1">
{[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 text-yellow-400 fill-current"/>)}
</div>

<p className="text-slate-600 mb-8 italic min-h-[100px]">
"{t.text}"
</p>

<div className="flex items-center gap-4">
<img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover"/>
<div>
<h4 className="font-bold text-slate-900">{t.name}</h4>
<p className="text-sm text-slate-500">{t.role}</p>
</div>
</div>

</motion.div>

))}

</div>
</div>

</section>

)

}

export default Testimonials