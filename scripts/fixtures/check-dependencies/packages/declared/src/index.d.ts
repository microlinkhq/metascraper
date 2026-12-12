import { Thing } from '@scope/dependency/subpath'

type FromPeer = import("peer-dependency").Peer
type FromOptional = import('optional-dependency').Optional
type FromNode = import('node:fs').Stats
type FromLocal = import('./local').Local
