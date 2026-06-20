'use client';

import { useMemo } from 'react';
import { packAlbumItems } from '@/utils/packAlbumItems';
import { AlbumItem } from './AlbumItem';
import styles from './AlbumGrid.module.css';

/**
 * AlbumGrid
 *
 * Receives the full list of album items and the active audio ID.
 * Calls packAlbumItems (pure function) to compute per-item colSpan values,
 * then renders them in a 12-column CSS grid.
 *
 * On mobile the CSS grid collapses to a flex column (see AlbumGrid.module.css),
 * where every item's aspect-ratio inline style preserves the correct ratio.
 *
 * Props:
 *   items         — albumData array
 *   activeAudioId — id of the item whose audio is on (null if all muted)
 *   onToggleAudio(id, e) — bubble up to AlbumView
 *   onOpenModal(id)      — bubble up to AlbumView
 */
export function AlbumGrid({ items, activeAudioId, onToggleAudio, onOpenModal }) {
    // Packing is O(n) and the result only changes when `items` changes.
    // useMemo prevents recomputing on audio-state changes.
    const rows = useMemo(() => packAlbumItems(items), [items]);

    // Flatten packed rows back to a single ordered array.
    // (We preserve row grouping in packAlbumItems for possible future use,
    //  but the CSS grid with dense packing doesn't need explicit row wrappers.)
    const packedItems = useMemo(() => rows.flatMap((row) => row.items), [rows]);

    return (
        <div className={styles.grid}>
            {packedItems.map((item) => (
                <AlbumItem
                    key={item.id}
                    item={item}
                    isUnmuted={activeAudioId === item.id}
                    onToggleAudio={onToggleAudio}
                    onOpen={onOpenModal}
                />
            ))}
        </div>
    );
}