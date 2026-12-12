import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import SwipeDownIcon from "@mui/icons-material/SwipeDown";

import {
  PictureBackground,
  PictureContainer,
  WeddingImage,
  Overlay,
  HeroContent,
  HeroKicker,
  CoupleName,
  HeroDivider,
  InvitationDescription,
  HeroBottom,
  GestureContainer,
  FingerIcon,
  SwipeMessage,
  //WeddingRings,
} from "./styles";

interface WeddingPictureProps {
  image?: string;
  nombreInvitado?: string;
}

export default function BirthdayCard({
  image = "/images/weddingpicture.png",
}: WeddingPictureProps) {
  const [showInstruction, setShowInstruction] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowInstruction(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, []);

  const handleInteraction = () => {
    setShowInstruction(false);
  };

  return (
    <PictureBackground>
      <PictureContainer
        id="inicio"
        onTouchStart={handleInteraction}
        onWheel={(event) => {
          if (event.deltaY > 0) handleInteraction();
        }}
      >
        <WeddingImage src={image} alt="Decoración romántica de boda" />

        <Overlay />

        <HeroContent>
          {/* <WeddingRings>
            <span className="ring ring-one" />
            <span className="ring ring-two" />
          </WeddingRings> */}
          <HeroKicker>
            <span />
            Con mucho cariño para tí:
            <span />
          </HeroKicker>

          <CoupleName>Esther R. Correa</CoupleName>

          <HeroDivider>
            <span />
            <Heart size={16} />
            <span />
          </HeroDivider>

          {/* <HeroDate>{CONFIG.dateLabel}</HeroDate> */}

          <InvitationDescription>
            Hay personas que hacen más bonito el mundo con su presencia, y tú
            eres una de ellas. Hoy deseo que la vida te abrace con nuevas
            alegrías, que tus sueños encuentren su camino y que cada día tengas
            una razón para sonreír. Que nunca te falten amor, salud y
            bendiciones. < br/> ¡Disfruta cada instante, porque hoy es un dia muy especial!
          </InvitationDescription>
          <HeroBottom>¡Feliz cumpleaños!</HeroBottom>
        </HeroContent>

        {showInstruction && (
          <GestureContainer>
            <FingerIcon>
              <SwipeDownIcon />
            </FingerIcon>

            <SwipeMessage>Desliza hacia abajo</SwipeMessage>
          </GestureContainer>
        )}

        {/* <HeroBottom>CON TODO NUESTRO AMOR</HeroBottom> */}
      </PictureContainer>
    </PictureBackground>
  );
}
