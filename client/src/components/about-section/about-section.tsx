import { motion } from "framer-motion";
import Container from "@/components/container";
import ContentPadding from "@/components/content-padding";
import SectionHeader from "@/components/section-header";
import { LinkArrow } from "@/assets/icons";

const variants = {
  initial: {
    opacity: 0,
  },
  animate: {
    opacity: 1,
  },
};

const transition = {
  type: "tween",
  duration: 0.4,
  delay: 0.4,
};

const viewport = {
  once: true,
  amount: "some" as const,
};

const AboutSection = () => {
  return (
    <section
      id="about"
      className="mb-10 bg-dark py-12 md:mb-20 lg:mb-28 xl:mb-32 2xl:mb-36"
    >
      <Container>
        <div className="flex flex-col items-center justify-center gap-12">
          <SectionHeader
            titleText="About VQnA"
            subtitleText="Read about the benchmark, the model and the results."
            textTheme="light"
          />
          <ContentPadding>
            <div className="flex w-full flex-col items-center justify-center gap-4">
              <motion.p
                variants={variants}
                transition={transition}
                viewport={viewport}
                initial="initial"
                whileInView="animate"
                className="w-full text-start font-poppins text-xl font-light text-white"
              >
                VizWiz is a visual question answering benchmark built from
                photos taken by blind people. Each photo comes with a spoken
                question, such as "What is this?" or "What is the expiration
                date?", and ten answers from crowd workers. A model has to
                answer the question, and it also has to recognize when the photo
                doesn't contain the answer. That happens for about a quarter of
                the questions.
                <br />
                <br />
                The photos are hard to work with. Many are blurred, badly
                framed, or taken in poor light, and the thing the person is
                asking about is often only partly in view. Most VQA datasets are
                built from curated photographs that rarely look like this.
                VizWiz is much closer to what an assistive app actually sees.
                <br />
                <br />
                NeuralVisions follows the approach of "Less Is More: Linear
                Layers on CLIP Features as Powerful VizWiz Model" by Deuser et
                al. The idea is to keep a large pretrained vision-language model
                frozen and train only a few linear layers on its features. In
                the VizWiz 2022 challenge, this reached 60.15% accuracy and
                83.78% average precision on answerability with no end-to-end
                fine-tuning.
                <br />
                <br />
                The features come from CLIP, which OpenAI trained to match
                images with their captions. Its image and text embeddings share
                one space and cover a wide range of concepts. CLIP can't answer
                questions on its own, but its embeddings already hold much of
                what a VQA model needs to know about objects, colors, scenes,
                and text.
                <br />
                <br />
                Our model encodes the photo with CLIP ViT-L/14@336px and the
                question with CLIP's text encoder. Both encoders stay frozen. We
                concatenate the two 768-dimensional embeddings, normalize them,
                and pass them through a small head made of dropout and linear
                layers. One branch picks an answer from the 5,410 answers seen
                in training. A second branch predicts the answer type: other,
                number, yes/no, or unanswerable. That prediction is turned into
                a gate over the answer vocabulary, so the model can learn, for
                example, to play down numbers when the question calls for a yes
                or no.
                <br />
                <br />
                A third branch predicts whether the question can be answered
                from the photo at all. It runs alongside the answer branch and
                doesn't change which answer the model picks. We train the three
                branches together on the sum of their losses: cross-entropy for
                the answer, cross-entropy for the answer type, and binary cross-
                entropy for answerability.
                <br />
                <br />
                We trained on the official VizWiz training set, minus 5% that we
                held out as a test set, stratified by answer type and
                answerability. The official validation set served as a second,
                independent check. The data is heavily skewed. Two thirds of the
                training questions have the answer type "other", 27% are
                unanswerable, and "What is this?" alone comes up more than 2,500
                times. We trained for 20 epochs with Adam, a learning rate of
                0.0005, and a batch size of 32.
                <br />
                <br />
                The deployed model reaches a VizWiz accuracy of 0.597 on the
                official validation set and 0.672 on our held-out split. Its
                average precision for spotting unanswerable questions is 0.804
                on validation and 0.803 on the held-out split. We trust the
                validation numbers more. The held-out split comes from the same
                pool as the training data, while the validation set has a
                different mix of questions: 32% of them are unanswerable,
                compared with 27% in training. The model also overfits.
                Validation accuracy stopped improving after about 8 epochs and
                validation loss was lowest at epoch 12, but the deployed weights
                are from epoch 20.
                <br />
                <br />
                These numbers come with caveats, and they probably overstate how
                well the model does. Our evaluation skips any question whose
                most common answer never appeared in training, because the model
                has no way to produce it. Most of those questions would have
                scored zero. We also compute the VizWiz accuracy metric in a
                simplified way, over all ten annotators at once instead of
                averaging over subsets of nine, and we don't normalize answers
                the way the official evaluation does. All of this comes from a
                single training run. Deuser et al. report 0.602 accuracy and
                0.838 average precision on the challenge test set, but the
                splits and metrics differ, so the two sets of numbers can't be
                compared directly.
                <br />
                <br />
                The approach has limits of its own. The model chooses from a
                fixed list of answers, so it can never give an answer it didn't
                see in training. It learns from only the most common of the ten
                answers for each question and ignores the other nine. And
                because CLIP stays frozen, the model inherits CLIP's weak spots,
                including badly degraded photos and reading text in images. That
                last one matters on VizWiz, where people often ask what a label
                or a screen says.
                <br />
                <br />
                Still, it's a useful baseline. A frozen CLIP model with a few
                linear layers lands in the same range as the published results
                for this approach, and training only touches a small head on
                precomputed features. The next steps are clear: score every
                question with the official evaluation code, keep the best
                checkpoint, and train on all ten answers instead of one.
              </motion.p>
              <hr className="h-px w-full border-none bg-muted" />
              <motion.div
                variants={variants}
                transition={transition}
                viewport={viewport}
                initial="initial"
                whileInView="animate"
                className="grid w-full grid-cols-2 gap-x-4 gap-y-2 lg:grid-cols-3 lg:gap-2"
              >
                <a
                  target="_blank"
                  href="/assets/files/Visual Question Answering on VizWiz with Frozen CLIP Features and a Gated Linear Head.pdf"
                  className="flex items-center justify-start gap-1 text-start font-poppins text-base font-light text-white underline lg:justify-center lg:text-center"
                >
                  Read our paper
                  <LinkArrow className="size-4 min-w-4 fill-white" />
                </a>
                <a
                  target="_blank"
                  href="https://www.kaggle.com/code/mohammadhelaly/visual-question-answering"
                  className="flex items-center justify-start gap-1 text-start font-poppins text-base font-light text-white underline lg:justify-center lg:text-center"
                >
                  Explore our notebook on Kaggle
                  <LinkArrow className="size-4 min-w-4 fill-white" />
                </a>
                <a
                  target="_blank"
                  href="https://openai.com/index/clip/"
                  className="flex items-center justify-start gap-1 text-start font-poppins text-base font-light text-white underline lg:justify-center lg:text-center"
                >
                  Read about CLIP
                  <LinkArrow className="size-4 min-w-4 fill-white" />
                </a>
                <a
                  target="_blank"
                  href="https://www.researchgate.net/publication/361274338_Less_Is_More_Linear_Layers_on_CLIP_Features_as_Powerful_VizWiz_Model"
                  className="flex items-center justify-start gap-1 text-start font-poppins text-base font-light text-white underline lg:justify-center lg:text-center"
                >
                  Read "Less is More"
                  <LinkArrow className="size-4 min-w-4 fill-white" />
                </a>
                <a
                  target="_blank"
                  href="https://huggingface.co/spaces/CVPR/VizWiz-CLIP-VQA/tree/main"
                  className="flex items-center justify-start gap-1 text-start font-poppins text-base font-light text-white underline lg:justify-center lg:text-center"
                >
                  Explore the code for "Less is More"
                  <LinkArrow className="size-4 min-w-4 fill-white" />
                </a>
                <a
                  target="_blank"
                  href="https://vizwiz.org/tasks-and-datasets/vqa/"
                  className="flex items-center justify-start gap-1 text-start font-poppins text-base font-light text-white underline lg:justify-center lg:text-center"
                >
                  Read about VizWiz VQA
                  <LinkArrow className="size-4 min-w-4 fill-white" />
                </a>
              </motion.div>
            </div>
          </ContentPadding>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
