import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import SwipeDownIcon from "@mui/icons-material/SwipeDown";

import { CONFIG } from "../../config/joseloNorma";

import {
  PictureBackground,
  PictureContainer,
  WeddingImage,
  Overlay,
  HeroContent,
  HeroKicker,
  CoupleName,
  HeroDivider,
  HeroDate,
  InvitationRecipient,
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
            Con mucho cariño para:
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
            Querida Esther, en este día tan especial quiero desearte un cumpleaños lleno de alegría, amor y momentos inolvidables. Que cada instante de este nuevo año de vida esté colmado de bendiciones y felicidad.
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
