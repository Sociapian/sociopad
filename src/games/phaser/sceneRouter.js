import { createSpaceShooterScene } from './SpaceShooterScene';
import { createSideScrollerScene } from './SideScrollerScene';
import { createBearJumpScene, createHogCatcherScene } from './PlatformAndCatchScene';
import {
  createSnakeScene,
  createTapBallScene,
  createThiefPoliceScene,
} from './ReflexArcadeScene';

export function getPhaserSceneCreator(gameId) {
  switch (gameId) {
    case 'alien-attack':
      return createSpaceShooterScene;
    case 'rocket-run':
    case 'submarine-adventure':
    case 'bike-escape':
      return createSideScrollerScene;
    case 'bear-swing':
      return createBearJumpScene;
    case 'save-the-hog':
      return createHogCatcherScene;
    case 'tap-the-ball':
      return createTapBallScene;
    case 'thief-police':
      return createThiefPoliceScene;
    case 'snake-adventure':
      return createSnakeScene;
    default:
      return createHogCatcherScene;
  }
}
