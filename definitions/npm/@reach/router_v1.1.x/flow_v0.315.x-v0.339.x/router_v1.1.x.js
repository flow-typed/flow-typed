// @flow

declare module '@reach/router' {
  import * as React from 'react';

  // The location that the router passes around is a plain object. It isn't based
  // on the `Location` of the DOM, because Flow 0.262 to 0.332 doesn't have the
  // DOM types unless their environment definitions are installed.
  declare interface DomLocation {
    readonly pathname: string;
    readonly search: string;
    readonly hash: string;
    readonly href: string;
    readonly origin: string;
    readonly protocol: string;
    readonly host: string;
    readonly hostname: string;
    readonly port: string;
    readonly state?: any;
    readonly key?: string;
  }

  declare export type NavigateFn = (
    to: string,
    options?: NavigateOptions<{...}>
  ) => void;

  declare export var navigate: NavigateFn;

  declare export type HistoryListener = () => void;

  declare export type HistoryUnlistener = () => void;

  declare export interface History {
    location: string;
    transitioning: boolean;
    listen: (listener: HistoryListener) => HistoryUnlistener;
    navigate: NavigateFn;
  }

  declare export interface HistorySource {
    readonly location: DomLocation;
    addEventListener(name: string, listener: (event: unknown) => void): void;
    removeEventListener(name: string, listener: (event: unknown) => void): void;

    history: interface {
      state: any;
      pushState(state: any, title: string, uri: string): void;
      replaceState(state: any, title: string, uri: string): void;
    };
  }

  declare export interface NavigateOptions<State> {
    state?: State;
    replace?: boolean;
  }

  declare type CommonRouteProps = {
    children?: React.Node,
    location?: DomLocation,
    navigate?: NavigateFn,
    uri?: string,
  };

  declare export type DefaultRouteProps = {
    ...CommonRouteProps,
    default: boolean,
    ...
  };

  declare export type RouteProps = {
    ...CommonRouteProps,
    path: string,
    ...
  };

  declare export type LocationProviderRenderFn = (context: {
    location: DomLocation,
    navigate: NavigateFn,
  }) => React.Node;

  declare export var Router: React.ComponentType<{
    children?: React.Node,
    basepath?: string,
    primary?: boolean,
    location?: DomLocation,
  }>;

  // `Link` passes the props it doesn't use to an `<a>`. They aren't checked: Flow
  // has no types for the props of `a` in these versions, and can't combine the
  // ones of the jsx environment definition with the optional props below.
  declare export type LinkProps<State> = {
    children: React.Node,
    innerRef?: React.RefSetter<React.ElementRef<'a'>>,
    getProps?: (props: {
      isCurrent: boolean,
      isPartiallyCurrent: boolean,
      href: string,
      location: DomLocation,
      ...
    }) => {...},
    state?: State,
    to?: string,
    replace?: boolean,
    // remove href, as it's ignored by the router
    href?: empty,
    ...
  };

  declare export var Link: {
    <State = unknown>(props: LinkProps<State>): React.Node,
    ...
  };

  declare export var Redirect: React.ComponentType<{
    from?: string,
    to: string,
    noThrow?: boolean,
    state?: any
  }>;

  declare export type MatchProps<Params> = {
    path: string,
    children: (props: {
      match: null | { uri: string, path: string, ...$Exact<Params> },
      location: DomLocation,
      navigate: NavigateFn,
    }) => React.Node,
  };

  declare export var Match: {
    <Params = {...}>(props: MatchProps<Params>): React.Node,
    ...
  };

  declare export var Location: React.ComponentType<{
    children: LocationProviderRenderFn,
  }>;

  declare export class LocationProvider extends React.Component<{
    history: History,
    children?: React.Node | LocationProviderRenderFn,
  }> {}

  declare export var ServerLocation: React.ComponentType<{
    url: string,
    children?: React.Node,
  }>;

  declare export function createHistory(source: HistorySource): History;

  declare export function createMemorySource(
    initialPath: string
  ): HistorySource;

  declare export function isRedirect(error: any): $Exact<{ uri: string, ... }>;

  declare export function redirectTo(uri: string): void;
}
