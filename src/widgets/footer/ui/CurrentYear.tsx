"use client";

import {type FC, useSyncExternalStore} from "react";

interface Props {
    /** Year rendered on the server. May be stale on static pages or differ from the visitor's timezone. */
    serverYear: number;
}

const subscribe = () => () => {};
const getYear = () => new Date().getFullYear();

// Hydrates with the server's year (no mismatch), then switches to the visitor's local year.
export const CurrentYear: FC<Props> = ({serverYear}) => {
    return useSyncExternalStore(subscribe, getYear, () => serverYear);
}
