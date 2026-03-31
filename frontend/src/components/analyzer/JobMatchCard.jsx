import { FaBriefcase } from "react-icons/fa"
import { motion } from "framer-motion"

function JobMatchCard({ job }) {

  return (

    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl p-6 shadow-lg"
    >

      <div className="flex items-center gap-2 mb-2">

        <FaBriefcase className="text-indigo-600"/>

        <h3 className="font-semibold">
          {job.title}
        </h3>

      </div>

      <p className="text-gray-600">
        {job.company}
      </p>

      <p className="text-green-600 font-semibold mt-2">
        Match Score: {job.score}%
      </p>

    </motion.div>

  )

}

export default JobMatchCard