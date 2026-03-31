import { CircularProgressbar } from "react-circular-progressbar"
import "react-circular-progressbar/dist/styles.css"
import { motion } from "framer-motion"

function ATSScoreCard({ score }) {

  return (

    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white/60 backdrop-blur-lg shadow-xl rounded-2xl p-8 w-72"
    >

      <h2 className="text-lg font-semibold mb-6">
        ATS Score
      </h2>

      <CircularProgressbar
        value={score}
        text={`${score}%`}
      />

    </motion.div>

  )

}

export default ATSScoreCard