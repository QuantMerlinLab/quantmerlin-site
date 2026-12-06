'use client';

/**
 * Lecteur vidéo des leçons — QuantMerlin Analytics Academy
 *
 * Donne au lecteur ce qu'a l'exemple : sous-titres activables (bouton CC),
 * vitesse de lecture, réglages, image dans l'image, plein écran, chapitres
 * dans la barre de progression, raccourcis clavier.
 *
 * Installation (une fois) :
 *   npm install @vidstack/react@1.12.13
 *
 * Fichiers à placer dans le dossier public/ du site :
 *   public/videos/module1-introduction.mp4                (Module1_Introduction_generique.mp4 renommée)
 *   public/videos/module1-introduction.fr.vtt             (sous-titres)
 *   public/videos/module1-introduction.chapitres.vtt      (chapitres)
 *   public/images/couverture_initiation_cryptomonnaie.jpg  (couverture, au début et à la fin)
 *
 * Utilisation dans la page de la leçon :
 *   <VideoLecon
 *     titre="Introduction au module 1"
 *     video="/videos/module1-introduction.mp4"
 *     sousTitres="/videos/module1-introduction.fr.vtt"
 *     chapitres="/videos/module1-introduction.chapitres.vtt"
 *     apercu="/images/couverture_initiation_cryptomonnaie.jpg"
 *   />
 */

import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/video.css';

import { MediaPlayer, MediaProvider, Poster, Track, useMediaState } from '@vidstack/react';
import { defaultLayoutIcons, DefaultVideoLayout } from '@vidstack/react/player/layouts/default';

// Réaffiche la couverture quand la vidéo est terminée.
// Elle lit l'état du lecteur de l'intérieur, sans re-rendre <MediaPlayer>.
function CouvertureFin({ src, alt }: { src: string; alt: string }) {
  const terminee = useMediaState('ended');
  if (!terminee) return null;
  return (
    <img
      src={src}
      alt={alt}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        pointerEvents: 'none',
      }}
    />
  );
}

type Props = {
  titre: string;
  video: string;
  sousTitres?: string;
  chapitres?: string;
  apercu?: string;
};

export default function VideoLecon({ titre, video, sousTitres, chapitres, apercu }: Props) {
  return (
    <MediaPlayer
      title={titre}
      src={{ src: video, type: 'video/mp4' }}
      playsInline
      crossOrigin
      lang="fr"
      style={{
        // couleurs de la marque : bleu nuit du logo, or des habillages
        ['--video-brand' as string]: '#d6ac54',
        ['--video-border-radius' as string]: '14px',
        aspectRatio: '16 / 9',
        backgroundColor: '#0e1430',
      }}
    >
      <MediaProvider>
        {apercu && <Poster className="vds-poster" src={apercu} alt={titre} />}
        {sousTitres && (
          <Track src={sousTitres} kind="subtitles" label="Français" lang="fr-FR" default />
        )}
        {chapitres && <Track src={chapitres} kind="chapters" lang="fr-FR" default />}
        {apercu && <CouvertureFin src={apercu} alt={titre} />}
      </MediaProvider>

      <DefaultVideoLayout
        icons={defaultLayoutIcons}
        playbackRates={[0.75, 1, 1.25, 1.5, 2]}
        translations={{
          Captions: 'Sous-titres',
          Chapters: 'Chapitres',
          Off: 'Désactivés',
          Settings: 'Réglages',
          Speed: 'Vitesse',
          Normal: 'Normale',
          Quality: 'Qualité',
          'Enter Fullscreen': 'Plein écran',
          'Exit Fullscreen': 'Quitter le plein écran',
          'Enter PiP': 'Image dans l’image',
          'Exit PiP': 'Quitter l’image dans l’image',
          Play: 'Lecture',
          Pause: 'Pause',
          Mute: 'Couper le son',
          Unmute: 'Rétablir le son',
          'Closed-Captions On': 'Sous-titres activés',
          'Closed-Captions Off': 'Sous-titres désactivés',
        }}
      />
    </MediaPlayer>
  );
}

/*
 * Variante sans aucune dépendance (lecteur du navigateur) :
 * ajoute au moins les sous-titres activables et l'image d'aperçu.
 *
 * <video controls playsInline preload="metadata"
 *        poster="/videos/module1-introduction-apercu.jpg" style={{ width: '100%' }}>
 *   <source src="/videos/module1-introduction.mp4" type="video/mp4" />
 *   <track src="/videos/module1-introduction.fr.vtt" kind="subtitles"
 *          srcLang="fr" label="Français" default />
 * </video>
 */
