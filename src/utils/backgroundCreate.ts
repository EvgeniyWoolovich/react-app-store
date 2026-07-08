import {Colors} from "../type/type";

export const backgroundCreate = (colors: Colors): string => {
    if (colors.color2) {
        return `
        radial-gradient(circle at 20% 10%, #${colors.color1} 0%, transparent 45%),
        radial-gradient(circle at 90% 85%, #${colors.color3} 0%, transparent 45%),
        radial-gradient(circle at 70% 50%, #${colors.color2} 0%, transparent 50%),
        linear-gradient(
            135deg,
            #${colors.color1} 0%,
            #${colors.color2} 60%,
            #${colors.color3} 100%
        )
    `;
    }
    return `
            radial-gradient(
                circle at 20% 15%,
                #${colors.color1} 0%,
                transparent 45%
            ),
            radial-gradient(
                circle at 85% 85%,
                #${colors.color3} 0%,
                transparent 45%
            ),
            radial-gradient(
                circle at 70% 40%,
                #${colors.color1} 0%,
                transparent 55%
            ),
            linear-gradient(
                135deg,
                #${colors.color1} 0%,
                #${colors.color3} 100%
            )
        `;
}