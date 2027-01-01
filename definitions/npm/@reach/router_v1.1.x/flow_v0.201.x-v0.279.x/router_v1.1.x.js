// @flow

declare module '@reach/router' {
  import type { ComponentType, ElementRef, Node } from 'react';
  import typeof { Component as TComponent } from 'react';

  // The first versions of this range only allow type imports here, and the last
  // ones don't have the global `React$Component`
  declare var Component: TComponent;

  // The location that the router passes around is a plain object. It isn't based
  // on the `Location` of the DOM, because Flow 0.262 to 0.332 doesn't have the
  // DOM types unless their environment definitions are installed.
  declare interface DomLocation {
    +pathname: string;
    +search: string;
    +hash: string;
    +href: string;
    +origin: string;
    +protocol: string;
    +host: string;
    +hostname: string;
    +port: string;
    +state?: any;
    +key?: string;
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
    location: DomLocation;
    addEventListener(name: string, listener: (event: any) => void): void;
    removeEventListener(name: string, listener: (event: any) => void): void;

    history: {
      state: any,
      pushState(state: any, title: string, uri: string): void,
      replaceState(state: any, title: string, uri: string): void,
      ...
    };
  }

  declare export interface NavigateOptions<State> {
    state?: State;
    replace?: boolean;
  }

  declare type CommonRouteProps = {|
    children?: Node,
    location?: DomLocation,
    navigate?: NavigateFn,
    uri?: string,
  |};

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

  declare export type LocationProviderRenderFn = (context: {|
    location: DomLocation,
    navigate: NavigateFn,
  |}) => Node;

  declare export var Router: ComponentType<{|
    children?: Node,
    basepath?: string,
    primary?: boolean,
    location?: DomLocation,
  |}>;

  // `Link` passes the props it doesn't use to an `<a>`. They aren't checked: the
  // props of `a` are `{[string]: any}` up to Flow 0.261, and later versions can't
  // combine the typed ones with the optional props below.
  declare export type LinkProps<State> = {
    children: Node,
    innerRef?:
      | null
      | { -current: null | ElementRef<'a'>, ... }
      | ((null | ElementRef<'a'>) => mixed),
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
    <State = mixed>(props: LinkProps<State>): Node,
    ...
  };

  declare export var Redirect: ComponentType<{|
    from?: string,
    to: string,
    noThrow?: boolean,
    state?: any
  |}>;

  declare export type MatchProps<Params> = {|
    path: string,
    children: (props: {|
      match: null | {| uri: string, path: string, ...$Exact<Params> |},
      location: DomLocation,
      navigate: NavigateFn,
    |}) => Node,
  |};

  declare export var Match: {
    <Params = {...}>(props: MatchProps<Params>): Node,
    ...
  };

  declare export var Location: ComponentType<{|
    children: LocationProviderRenderFn,
  |}>;

  declare export class LocationProvider extends Component<{|
    history: History,
    children?: Node | LocationProviderRenderFn,
  |}> {}

  declare export var ServerLocation: ComponentType<{|
    url: string,
    children?: Node,
  |}>;

  declare export function createHistory(source: HistorySource): History;

  declare export function createMemorySource(
    initialPath: string
  ): HistorySource;

  declare export function isRedirect(error: any): $Exact<{ uri: string, ... }>;

  declare export function redirectTo(uri: string): void;
}
