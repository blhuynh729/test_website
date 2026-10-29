# frozen_string_literal: true

# Adds an `arduino` language for fenced code blocks (```arduino).
# It is C++ plus Arduino built-ins (pinMode, digitalWrite, HIGH, LOW, ...)
# so they get their own colors in example sketches.
#
# Custom plugins run because the site is built by GitHub Actions
# (.github/workflows/pages.yml), not the classic GitHub Pages builder.

require "rouge"

module Rouge
  module Lexers
    load_lexer "cpp.rb"

    class Arduino < Cpp
      title "Arduino"
      desc "Arduino sketch (C++ with Arduino core built-ins)"
      tag "arduino"
      aliases "ino"

      FUNCTIONS = %w(
        pinMode digitalWrite digitalRead analogRead analogWrite analogReference
        analogReadResolution analogWriteResolution
        delay delayMicroseconds millis micros
        pulseIn pulseInLong tone noTone shiftIn shiftOut
        attachInterrupt detachInterrupt digitalPinToInterrupt interrupts noInterrupts
        map constrain min max abs sq sqrt pow sin cos tan
        random randomSeed bitRead bitWrite bitSet bitClear bit lowByte highByte
        Serial Serial1 Serial2 Serial3 Wire SPI Servo Stepper
      ).freeze

      CONSTANTS = %w(
        HIGH LOW INPUT OUTPUT INPUT_PULLUP LED_BUILTIN
        A0 A1 A2 A3 A4 A5 A6 A7
        CHANGE RISING FALLING DEC HEX BIN OCT
      ).freeze

      def self.keywords_type
        @keywords_type ||= super + Set.new(%w(boolean byte word String))
      end

      def self.builtins
        @builtins ||= Set.new(FUNCTIONS)
      end

      prepend :statements do
        rule %r/\b(?:#{CONSTANTS.join('|')})\b/, Name::Constant
      end
    end
  end
end
