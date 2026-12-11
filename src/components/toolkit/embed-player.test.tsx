import { cleanup, render } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { EmbedPlayer } from './embed-player';

afterEach(()=>{cleanup();vi.restoreAllMocks();});

it('reveals each newly opened watch video without moving the screen for playback controls',()=>{
  const scroll=vi.fn();
  Object.defineProperty(HTMLElement.prototype,'scrollIntoView',{configurable:true,writable:true,value:scroll});
  vi.spyOn(window,'requestAnimationFrame').mockImplementation(callback=>{callback(0);return 1;});
  const view=render(<EmbedPlayer id="jNQXAC9IVRw" offset={0} revealOnOpen/>);
  expect(scroll).toHaveBeenCalledTimes(1);
  expect(scroll).toHaveBeenCalledWith({behavior:'instant',block:'center',inline:'nearest'});
  view.rerender(<EmbedPlayer id="jNQXAC9IVRw" offset={30} revealOnOpen/>);
  expect(scroll).toHaveBeenCalledTimes(1);
  view.rerender(<EmbedPlayer id="dQw4w9WgXcQ" offset={0} revealOnOpen/>);
  expect(scroll).toHaveBeenCalledTimes(2);
});

it('leaves other embedded players at the existing scroll position',()=>{
  const scroll=vi.fn();
  Object.defineProperty(HTMLElement.prototype,'scrollIntoView',{configurable:true,writable:true,value:scroll});
  render(<EmbedPlayer id="jNQXAC9IVRw" offset={0}/>);
  expect(scroll).not.toHaveBeenCalled();
});

it('dismisses the focused watch input when bringing the video into view',()=>{
  const form=document.createElement('form');
  form.id='tool-action';
  const input=document.createElement('input');
  form.append(input);document.body.append(form);input.focus();
  vi.spyOn(window,'requestAnimationFrame').mockImplementation(()=>1);
  render(<EmbedPlayer id="jNQXAC9IVRw" offset={0} revealOnOpen/>);
  expect(document.activeElement).not.toBe(input);
  form.remove();
});