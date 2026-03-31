import { motion } from "framer-motion"

function SkillGapCard({ skills }) {

  return (

    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white/50 backdrop-blur-md border border-white/40 p-6 rounded-2xl shadow-lg"
    >

      <h3 className="font-semibold mb-4">
        Missing Skills
      </h3>

      <ul className="list-disc ml-5 text-gray-700">

        {skills.map((skill,index)=>(
          <li key={index}>{skill}</li>
        ))}

      </ul>

    </motion.div>

  )

}

export default SkillGapCard