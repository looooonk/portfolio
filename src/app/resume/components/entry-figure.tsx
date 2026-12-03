import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { X } from "lucide-react";
import styles from "./entry-figure.module.css";

export interface ResumeFigure {
    image: StaticImageData;
    caption: string;
    source?: string;
}

export default function EntryFigure({ title, figure }: { title: string; figure: ResumeFigure }) {
    const dialog = useRef<HTMLDialogElement>(null);

    return (
        <div className={styles.slot}>
            <button
                type="button"
                className={styles.thumbnail}
                aria-label={`Enlarge figure for ${title}`}
                aria-haspopup="dialog"
                onClick={() => dialog.current?.showModal()}
            >
                <Image src={figure.image} alt="" sizes="(min-width: 640px) 120px, 80px" />
            </button>
            <dialog
                ref={dialog}
                aria-label={`Figure for ${title}`}
                className={styles.dialog}
                onClick={(event) => {
                    if (event.target === event.currentTarget) dialog.current?.close();
                }}
            >
                <figure className={styles.figure}>
                    <Image src={figure.image} alt={figure.caption} sizes="(min-width: 1024px) 960px, 94vw" />
                    <figcaption>
                        <span>
                            {figure.caption}
                            {figure.source && (
                                <>{" "}<a href={figure.source} target="_blank" rel="noreferrer">Source</a></>
                            )}
                        </span>
                        <button type="button" aria-label="Close figure" onClick={() => dialog.current?.close()}>
                            <X size={18} aria-hidden="true" />
                        </button>
                    </figcaption>
                </figure>
            </dialog>
        </div>
    );
}
