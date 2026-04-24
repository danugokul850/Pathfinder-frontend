import { motion } from 'framer-motion';

const Card = ({ children, title, className = '', delay = 0 }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className={`card bg-base-100 border border-base-300 shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      <div className="card-body p-6">
        {title && <h3 className="card-title text-lg font-bold mb-4">{title}</h3>}
        {children}
      </div>
    </motion.div>
  );
};

export default Card;