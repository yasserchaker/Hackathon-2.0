import { motion } from 'framer-motion';
import PropTypes from 'prop-types';

function Card({ 
  children, 
  title, 
  subtitle,
  icon,
  className = '',
  hover = true,
  ...props 
}) {
  return (
    <motion.div
      className={`
        bg-white rounded-xl shadow-md overflow-hidden
        ${hover ? 'hover:shadow-xl' : ''}
        transition-shadow duration-300
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={hover ? { y: -5 } : {}}
      {...props}
    >
      {(title || icon) && (
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            {icon && (
              <div className="shrink-0 text-primary-600">
                {icon}
              </div>
            )}
            <div className="flex-1">
              {title && (
                <h3 className="text-lg font-semibold text-gray-900">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-sm text-gray-500 mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
      <div className="px-6 py-4">
        {children}
      </div>
    </motion.div>
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  subtitle: PropTypes.string,
  icon: PropTypes.node,
  className: PropTypes.string,
  hover: PropTypes.bool,
};

export default Card;
