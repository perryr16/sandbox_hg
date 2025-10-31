'use client';
import * as motion from "motion/react-client";

interface ResponseSectionProps {
  response: string | null;
  responseType: 'data' | 'chat';
  isLoading?: boolean;
}

export function ResponseSection({ response, responseType, isLoading = false }: ResponseSectionProps) {
  // Only show loading animation if loading AND no response yet
  const showLoadingAnimation = isLoading && !response;

  // Use different image based on response type
  const loadingImage = responseType === 'chat' ? '/claude-man.png' : '/robot-rosey.png';
  const loadingAlt = responseType === 'chat' ? 'Claude walking' : 'Robot Rosey walking';

  return (
    <motion.div
      className="border rounded p-4 relative overflow-hidden min-h-[500px] overflow-auto"
      animate={{
        backgroundColor: showLoadingAnimation ? ['#1f2937', '#000000', '#1f2937'] : '#1f2937',
      }}
      transition={{
        duration: 1.5,
        repeat: showLoadingAnimation ? Infinity : 0,
        ease: "easeInOut"
      }}
    >
      {showLoadingAnimation && (
        <div className="absolute inset-0 flex items-center">
          <motion.img
            src={loadingImage}
            alt={loadingAlt}
            className="h-[70%] object-contain"
            animate={{
              x: ['-300px', 'calc(100vw + 300px)'],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>
      )}

      {responseType === 'chat' ? (
        <div className="whitespace-pre-wrap text-gray-300 leading-relaxed">
          {showLoadingAnimation ? '' : response}
        </div>
      ) : (
        Array.isArray(response) && typeof response[0] === 'string' ? (
          <pre className="whitespace-pre-wrap font-mono text-sm text-gray-300">
            {response.join('\n')}
          </pre>
        ) : (
          <pre className="whitespace-pre-wrap font-mono text-sm text-gray-300">
            {JSON.stringify(response, null, 2)}
          </pre>
        )
      )}
    </motion.div>
  );
}
