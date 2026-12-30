/**
 * THE STRICTLY ENFORCED CONTRACT.
 * ARCHITECTURE NOTE: We have narrowed the scope of this base class to represent
 * a "Field-Capable Player." By doing so, we ensure that the playFieldPosition
 * method is a valid expectation for every single subclass. This is the
 * foundation of Liskov Substitution—the base class makes a promise that
 * the subclasses must keep.
 */
abstract class Player {
  abstract playFieldPosition(): void;
}

export default Player;
