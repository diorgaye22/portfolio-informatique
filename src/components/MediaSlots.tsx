import { useState } from 'react';
import { FileText } from 'lucide-react';

type MediaPlaceholderProps = {
  chemin?: string;
  typeMedia?: 'image' | 'pdf';
};

function MediaPlaceholder({ typeMedia = 'image' }: MediaPlaceholderProps) {
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-night-700 bg-night-900/40 p-6 text-center">
      <p className="text-sm font-medium text-night-400">
        Emplacement réservé à votre {typeMedia === 'pdf' ? 'rapport PDF' : 'capture d\u2019écran'}
      </p>
      <p className="text-xs text-night-500">
        Placez votre fichier dans le dossier « public » puis indiquez son chemin dans content.ts
      </p>
    </div>
  );
}

function isConfigured(chemin?: string) {
  return Boolean(chemin && chemin.trim().length > 0);
}

export function MediaFigure({
  chemin,
  typeMedia = 'image',
  alt,
  contenirEntier = false,
}: MediaPlaceholderProps & { alt?: string; contenirEntier?: boolean }) {
  const [erreur, setErreur] = useState(false);

  if (!isConfigured(chemin) || erreur) {
    return <MediaPlaceholder typeMedia={typeMedia} />;
  }

  return (
    <figure className="overflow-hidden rounded-xl border border-night-800 bg-night-950">
      <img
        src={chemin}
        alt={alt ?? ''}
        loading="lazy"
        onError={() => setErreur(true)}
        className={
          contenirEntier
            ? 'w-full h-auto object-contain bg-night-950'
            : 'aspect-video w-full object-cover transition-transform duration-300 hover:scale-[1.02]'
        }
      />
    </figure>
  );
}

export function Galerie({ galerie, titre }: { galerie?: string[]; titre: string }) {
  if (!galerie || galerie.length === 0) {
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        <p className="col-span-full text-sm text-night-400">Aucune capture ajoutée pour le moment.</p>
        <MediaPlaceholder />
        <MediaPlaceholder />
      </div>
    );
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {galerie.map((chemin, i) => (
        <MediaFigure key={i} chemin={chemin} alt={`${titre} — capture ${i + 1}`} />
      ))}
    </div>
  );
}

export function RapportLink({ rapport }: { rapport: string }) {
  if (!isConfigured(rapport)) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-night-800 px-4 py-2 text-xs font-medium text-night-500">
        <FileText size={14} aria-hidden="true" />
        Rapport PDF à ajouter
      </span>
    );
  }
  return (
    <a
      href={rapport}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full bg-electric-950/40 px-4 py-2 text-xs font-medium text-electric-300 hover:bg-electric-950/60"
    >
      <FileText size={14} aria-hidden="true" />
      Consulter le rapport PDF
    </a>
  );
}
